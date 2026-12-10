
import { afterEach, describe, expect, it, vi } from 'vitest'
import { getCryptoPrices } from '../cryptoService'

const bitcoinResponse = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: 'https://example.com/bitcoin.png',
  current_price: 90000,
  price_change_percentage_24h: 2.5,
}

describe('cryptoService', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('consulta y normaliza correctamente los datos recibidos', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [bitcoinResponse],
    })

    vi.stubGlobal('fetch', fetchMock)

    const result = await getCryptoPrices('usd')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toContain('vs_currency=usd')
    expect(result).toEqual([bitcoinResponse])
  })

  it('maneja correctamente una respuesta HTTP fallida', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
    })

    vi.stubGlobal('fetch', fetchMock)

    await expect(
      getCryptoPrices('usd'),
    ).rejects.toThrow('Error al consultar CoinGecko: 429')
  })

  it('rechaza datos con formato inválido', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 'bitcoin',
          name: 'Bitcoin',
          symbol: 'btc',
          image: 'https://example.com/bitcoin.png',
          current_price: '90000',
        },
      ],
    })

    vi.stubGlobal('fetch', fetchMock)

    await expect(
      getCryptoPrices('usd'),
    ).rejects.toThrow('La respuesta contiene datos incompletos o inválidos.')
  })
})
