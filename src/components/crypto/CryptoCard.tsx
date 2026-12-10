
import { Link } from 'react-router-dom'
import type { CryptoPrice } from '../../services/cryptoService'

interface CryptoCardProps {
  crypto: CryptoPrice
  currency: string
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

function CryptoCard({
  crypto,
  currency,
  isFavorite,
  onToggleFavorite,
}: CryptoCardProps) {
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: currency.toUpperCase(),
    currencyDisplay: 'code',
    maximumFractionDigits: 2,
  }).format(crypto.current_price)

  const priceChange = crypto.price_change_percentage_24h
  const isPositive = priceChange >= 0

  return (
    <article className="crypto-card">
      <div className="crypto-card__actions">
        <Link
          to={`/criptomonedas/${crypto.id}?currency=${currency}`}
          className="crypto-card__link"
          aria-label={`Ver detalles de ${crypto.name}`}
        >
          Ver detalles
        </Link>

        <button
          type="button"
          className={`crypto-card__favorite ${
            isFavorite ? 'is-favorite' : ''
          }`}
          onClick={() => onToggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Quitar ${crypto.name} de favoritos`
              : `Agregar ${crypto.name} a favoritos`
          }
        >
          {isFavorite ? '★ Favorita' : '☆ Favorito'}
        </button>
      </div>

      <div className="crypto-card__header">
        <img
          className="crypto-card__image"
          src={crypto.image}
          alt={`Logo de ${crypto.name}`}
        />

        <div>
          <h3>{crypto.name}</h3>
          <span>{crypto.symbol.toUpperCase()}</span>
        </div>
      </div>

      <div className="crypto-card__price">
        {formattedPrice}
      </div>

      <div
        className={`crypto-card__change ${
          isPositive ? 'positive' : 'negative'
        }`}
      >
        {isPositive ? '+' : ''}
        {priceChange.toFixed(2)}% en 24 h
      </div>
    </article>
  )
}

export default CryptoCard
