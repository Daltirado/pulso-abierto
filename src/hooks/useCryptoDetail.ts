
import { useCallback, useEffect, useState } from 'react'
import {
  getCryptoById,
  type CryptoPrice,
  type Currency,
} from '../services/cryptoService'

function useCryptoDetail(id: string, currency: Currency = 'usd') {
  const [crypto, setCrypto] = useState<CryptoPrice | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const retry = useCallback(() => {
    setRetryCount((previous) => previous + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function fetchDetail() {
      setIsLoading(true)
      setError(null)
      setCrypto(null)

      try {
        const data = await getCryptoById(
          id,
          currency,
          controller.signal,
        )

        if (!controller.signal.aborted) {
          setCrypto(data)

          if (!data) {
            setError('No se encontró la criptomoneda solicitada.')
          }
        }
      } catch (err) {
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
    }

    fetchDetail()

    return () => {
      controller.abort()
    }
  }, [id, currency, retryCount])

  return {
    crypto,
    isLoading,
    error,
    retry,
  }
}

export default useCryptoDetail
