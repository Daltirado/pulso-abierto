
import type { CryptoPrice } from '../../services/cryptoService'
import CryptoCard from './CryptoCard'

interface CryptoListProps {
  cryptos: CryptoPrice[]
  currency: string
  favoriteIds: string[]
  onToggleFavorite: (id: string) => void
}

function CryptoList({
  cryptos,
  currency,
  favoriteIds,
  onToggleFavorite,
}: CryptoListProps) {
  if (cryptos.length === 0) {
    return (
      <p className="crypto-list__empty">
        No se encontraron criptomonedas.
      </p>
    )
  }

  return (
    <section className="crypto-list" aria-label="Precios de criptomonedas">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          crypto={crypto}
          currency={currency}
          isFavorite={favoriteIds.includes(crypto.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default CryptoList
