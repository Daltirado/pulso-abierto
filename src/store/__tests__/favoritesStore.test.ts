
import { beforeEach, describe, expect, it } from 'vitest'
import useFavoritesStore from '../favoritesStore'

describe('Favorites Store', () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favoriteIds: [] })
    localStorage.clear()
  })

  it('agrega una criptomoneda a favoritos', () => {
    useFavoritesStore.getState().addFavorite('bitcoin')

    expect(
      useFavoritesStore.getState().favoriteIds,
    ).toContain('bitcoin')
  })

  it('evita agregar criptomonedas duplicadas', () => {
    useFavoritesStore.getState().addFavorite('bitcoin')
    useFavoritesStore.getState().addFavorite('bitcoin')

    expect(
      useFavoritesStore.getState().favoriteIds,
    ).toEqual(['bitcoin'])
  })

  it('elimina una criptomoneda de favoritos', () => {
    useFavoritesStore.getState().addFavorite('bitcoin')
    useFavoritesStore.getState().removeFavorite('bitcoin')

    expect(
      useFavoritesStore.getState().favoriteIds,
    ).not.toContain('bitcoin')
  })

  it('alterna entre agregar y quitar favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('ethereum')

    expect(
      useFavoritesStore.getState().favoriteIds,
    ).toContain('ethereum')

    useFavoritesStore.getState().toggleFavorite('ethereum')

    expect(
      useFavoritesStore.getState().favoriteIds,
    ).not.toContain('ethereum')
  })

  it('persiste los favoritos en localStorage', () => {
    useFavoritesStore.getState().addFavorite('solana')

    const savedData = localStorage.getItem(
      'pulso-abierto-favorites',
    )

    expect(savedData).not.toBeNull()
    expect(savedData).toContain('solana')
  })
})
