

import { Link, useParams, useSearchParams } from 'react-router-dom'
import CryptoStatus from '../components/ui/CryptoStatus'
import useCryptoDetail from '../hooks/useCryptoDetail'
import useFavoritesStore from '../store/favoritesStore'
import type { Currency } from '../services/cryptoService'

function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()

  const requestedCurrency = searchParams.get('currency')

  const currency: Currency =
    requestedCurrency === 'clp' ||
    requestedCurrency === 'eur' ||
    requestedCurrency === 'usd'
      ? requestedCurrency
      : 'usd'

  const {
    crypto,
    isLoading,
    error,
    retry,
  } = useCryptoDetail(id ?? '', currency)

  const favoriteIds = useFavoritesStore(
    (state) => state.favoriteIds,
  )

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  )

  if (isLoading || error) {
    return (
      <div className="crypto-detail">
        <CryptoStatus
          isLoading={isLoading}
          error={error}
          onRetry={retry}
        />

        <Link className="crypto-detail__back" to="/">
          Volver a los precios
        </Link>
      </div>
    )
  }

  if (!crypto) {
    return null
  }

  const isFavorite = favoriteIds.includes(crypto.id)

  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: currency.toUpperCase(),
    currencyDisplay: 'code',
    maximumFractionDigits: 2,
  }).format(crypto.current_price)

  const isPositive = crypto.price_change_percentage_24h >= 0

  return (
    <section className="crypto-detail">
      <Link className="crypto-detail__back" to="/">
        ← Volver a los precios
      </Link>

      <article className="crypto-detail__card">
        <img
          src={crypto.image}
          alt={`Logo de ${crypto.name}`}
        />

        <h1>{crypto.name}</h1>

        <span className="crypto-detail__symbol">
          {crypto.symbol.toUpperCase()}
        </span>

        <p className="crypto-detail__price">
          {formattedPrice}
        </p>

        <p
          className={
            isPositive
              ? 'crypto-detail__change positive'
              : 'crypto-detail__change negative'
          }
        >
          {isPositive ? '+' : ''}
          {crypto.price_change_percentage_24h.toFixed(2)}% en 24 h
        </p>

        <button
          type="button"
          className={`crypto-card__favorite ${
            isFavorite ? 'is-favorite' : ''
          }`}
          onClick={() => toggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Quitar ${crypto.name} de favoritos`
              : `Agregar ${crypto.name} a favoritos`
          }
        >
          {isFavorite ? '★ Favorita' : '☆ Favorito'}
        </button>
      </article>
    </section>
  )
}

export default CryptoDetailPage
