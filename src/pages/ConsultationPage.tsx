
import { useMemo, useState } from 'react'
import ConsultationHeader from '../components/consultation/ConsultationHeader'
import ConsultationForm from '../components/consultation/ConsultationForm'
import CryptoList from '../components/crypto/CryptoList'
import CryptoStatus from '../components/ui/CryptoStatus'
import useCryptoPrices from '../hooks/useCryptoPrices'
import {
    consultationSchema,
    type ConsultationFormData,
} from '../schemas/consultationSchema'
import type { Currency } from '../services/cryptoService'
import useFavoritesStore from '../store/favoritesStore'

interface FormErrors {
    searchTerm?: string
    currency?: string
}

function ConsultationPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [currency, setCurrency] = useState<Currency>('usd')
    const [queriedCurrency, setQueriedCurrency] = useState<Currency>('usd')
    const [errors, setErrors] = useState<FormErrors>({})
    const [hasSearched, setHasSearched] = useState(false)

    function clearErrors() {
        setErrors({})
    }

    const favoriteIds = useFavoritesStore(
        (state) => state.favoriteIds,
    )

    const toggleFavorite = useFavoritesStore(
        (state) => state.toggleFavorite,
    )

    const {
        cryptos,
        isLoading,
        error,
        fetchPrices,
        retry,
    } = useCryptoPrices()

    const visibleCryptos = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase()

        return cryptos.filter((crypto) =>
            crypto.name.toLowerCase().includes(normalizedSearch) ||
            crypto.symbol.toLowerCase().includes(normalizedSearch),
        )
    }, [cryptos, searchTerm])

    async function handleSubmit() {
        const result = consultationSchema.safeParse({
            searchTerm,
            currency,
        })

        if (!result.success) {
            const fieldErrors = result.error.flatten().fieldErrors

            setErrors({
                searchTerm: fieldErrors.searchTerm?.[0],
                currency: fieldErrors.currency?.[0],
            })

            return
        }

        const validData: ConsultationFormData = result.data

        setErrors({})
        setHasSearched(true)
        setQueriedCurrency(validData.currency)

        await fetchPrices(validData.currency)
    }

    return (
        <>
            <ConsultationHeader />

            <p className="crypto-results__count" role="status">
                {favoriteIds.length} criptomoneda(s) en favoritos
            </p>

            <ConsultationForm
                searchTerm={searchTerm}
                currency={currency}
                searchTermError={errors.searchTerm}
                currencyError={errors.currency}
                onSearchTermChange={(value) => {
                    setSearchTerm(value)
                    clearErrors()
                }}
                onCurrencyChange={(value) => {
                    setCurrency(value)
                    clearErrors()
                }}
                onSubmit={handleSubmit}
            />

            <CryptoStatus
                isLoading={isLoading}
                error={error}
                onRetry={retry}
            />

            {!isLoading && !error && hasSearched && (
                <>
                    <p className="crypto-results__count" role="status">
                        {visibleCryptos.length} criptomoneda(s) encontrada(s)
                    </p>

                    <CryptoList
                        cryptos={visibleCryptos}
                        currency={queriedCurrency}
                        favoriteIds={favoriteIds}
                        onToggleFavorite={toggleFavorite}
                    />
                </>
            )}
        </>
    )
}

export default ConsultationPage
