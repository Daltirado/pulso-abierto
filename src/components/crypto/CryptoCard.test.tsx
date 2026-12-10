
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import CryptoCard from './CryptoCard'
import type { CryptoPrice } from '../../services/cryptoService'

const bitcoin: CryptoPrice = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: 'https://example.com/bitcoin.png',
  current_price: 90000,
  price_change_percentage_24h: 2.5,
}

describe('CryptoCard', () => {
  it('permite agregar una criptomoneda a favoritos', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()

    render(
      <MemoryRouter>
        <CryptoCard
          crypto={bitcoin}
          currency="usd"
          isFavorite={false}
          onToggleFavorite={onToggleFavorite}
        />
      </MemoryRouter>,
    )

    const favoriteButton = screen.getByRole('button', {
      name: 'Agregar Bitcoin a favoritos',
    })

    expect(favoriteButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(favoriteButton)

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin')
  })

  it('refleja cuando una criptomoneda ya es favorita', () => {
    const onToggleFavorite = vi.fn()

    render(
      <MemoryRouter>
        <CryptoCard
          crypto={bitcoin}
          currency="usd"
          isFavorite={true}
          onToggleFavorite={onToggleFavorite}
        />
      </MemoryRouter>,
    )

    const favoriteButton = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritos',
    })

    expect(favoriteButton).toHaveAttribute('aria-pressed', 'true')
    expect(favoriteButton).toHaveTextContent('★ Favorita')
  })

  it('permite quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()

    render(
      <MemoryRouter>
        <CryptoCard
          crypto={bitcoin}
          currency="usd"
          isFavorite={true}
          onToggleFavorite={onToggleFavorite}
        />
      </MemoryRouter>,
    )

    const favoriteButton = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritos',
    })

    await user.click(favoriteButton)

    expect(onToggleFavorite).toHaveBeenCalledWith('bitcoin')
  })
})
