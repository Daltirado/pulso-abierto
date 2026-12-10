
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  getCryptoPrices,
  type CryptoPrice,
  type Currency,
} from '../services/cryptoService'

function useCryptoPrices() {
  const [cryptos, setCryptos] = useState<CryptoPrice[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const controllerRef = useRef<AbortController | null>(null)
  const lastCurrencyRef = useRef<Currency>('usd')

  const fetchPrices = useCallback(async (currency: Currency) => {
    controllerRef.current?.abort()

    const controller = new AbortController()
    controllerRef.current = controller
    lastCurrencyRef.current = currency

    setIsLoading(true)
    setError(null)

    try {
      const data = await getCryptoPrices(currency, controller.signal)

      if (!controller.signal.aborted) {
        setCryptos(data)
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return
      }

      if (!controller.signal.aborted) {
        setError(
          err instanceof Error
            ? err.message
            : 'Ocurrió un error inesperado.',
        )
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false)
      }
    }
  }, [])

  const retry = useCallback(() => {
    fetchPrices(lastCurrencyRef.current)
  }, [fetchPrices])

  useEffect(() => {
    return () => {
      controllerRef.current?.abort()
    }
  }, [])

  return {
    cryptos,
    isLoading,
    error,
    fetchPrices,
    retry,
  }
}

export default useCryptoPrices
