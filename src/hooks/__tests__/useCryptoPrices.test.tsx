
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import useCryptoPrices from '../useCryptoPrices'
import type { CryptoPrice } from '../../services/cryptoService'

const { getCryptoPricesMock } = vi.hoisted(() => {
  return {
    getCryptoPricesMock: vi.fn(),
  }
})

vi.mock('../../services/cryptoService', () => {
  return {
    getCryptoPrices: getCryptoPricesMock,
  }
})

const bitcoin: CryptoPrice = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: 'https://example.com/bitcoin.png',
  current_price: 90000,
  price_change_percentage_24h: 2.5,
}

describe('useCryptoPrices', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })
  
  it('cancela una consulta anterior y evita respuestas obsoletas', async () => {
    let resolveFirst!: (data: CryptoPrice[]) => void
    let resolveSecond!: (data: CryptoPrice[]) => void

    const firstRequest = new Promise<CryptoPrice[]>((resolve) => {
      resolveFirst = resolve
    })

    const secondRequest = new Promise<CryptoPrice[]>((resolve) => {
      resolveSecond = resolve
    })

    getCryptoPricesMock
      .mockReturnValueOnce(firstRequest)
      .mockReturnValueOnce(secondRequest)

    const { result } = renderHook(() => useCryptoPrices())

    act(() => {
      void result.current.fetchPrices('usd')
    })

    const firstSignal = getCryptoPricesMock.mock.calls[0][1]

    act(() => {
      void result.current.fetchPrices('eur')
    })

    expect(firstSignal.aborted).toBe(true)

    await act(async () => {
      resolveSecond([{
        ...bitcoin,
        current_price: 95000,
      }])
      await secondRequest
    })

    await act(async () => {
      resolveFirst([bitcoin])
      await firstRequest
    })

    expect(result.current.cryptos[0].current_price).toBe(95000)
    expect(result.current.error).toBeNull()
    expect(result.current.isLoading).toBe(false)
  })


  it('maneja el estado de carga y exito', async () => {
    let resolveRequest!: (data: CryptoPrice[]) => void

    const request = new Promise<CryptoPrice[]>((resolve) => {
      resolveRequest = resolve
    })

    getCryptoPricesMock.mockReturnValue(request)

    const { result } = renderHook(() => useCryptoPrices())

    act(() => {
      void result.current.fetchPrices('usd')
    })

    expect(result.current.isLoading).toBe(true)

    await act(async () => {
      resolveRequest([bitcoin])
      await request
    })

    expect(result.current.isLoading).toBe(false)
    expect(result.current.cryptos).toEqual([bitcoin])
    expect(result.current.error).toBeNull()
  })

  it('maneja una respuesta vacia', async () => {
    getCryptoPricesMock.mockResolvedValue([])

    const { result } = renderHook(() => useCryptoPrices())

    await act(async () => {
      await result.current.fetchPrices('usd')
    })

    expect(result.current.isLoading).toBe(false)
    expect(result.current.cryptos).toEqual([])
    expect(result.current.error).toBeNull()
  })

  it('permite reintentar una consulta despues de un error', async () => {
    getCryptoPricesMock
      .mockRejectedValueOnce(new Error('Error de conexion'))
      .mockResolvedValueOnce([bitcoin])

    const { result } = renderHook(() => useCryptoPrices())

    await act(async () => {
      await result.current.fetchPrices('usd')
    })

    expect(result.current.error).toBe('Error de conexion')

    act(() => {
      result.current.retry()
    })

    await waitFor(() => {
      expect(result.current.error).toBeNull()
      expect(result.current.cryptos).toEqual([bitcoin])
      expect(result.current.isLoading).toBe(false)
    })

    expect(getCryptoPricesMock).toHaveBeenCalledTimes(2)
  })
})
