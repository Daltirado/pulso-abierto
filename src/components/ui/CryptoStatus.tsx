
interface CryptoStatusProps {
  isLoading: boolean
  error: string | null
  onRetry: () => void
}

function CryptoStatus({
  isLoading,
  error,
  onRetry,
}: CryptoStatusProps) {
  if (isLoading) {
    return (
      <div className="crypto-status" role="status" aria-live="polite">
        <span className="crypto-status__loader" />
        <p>Consultando precios del mercado...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="crypto-status crypto-status--error" role="alert">
        <p>{error}</p>

        <button type="button" onClick={onRetry}>
          Reintentar consulta
        </button>
      </div>
    )
  }

  return null
}

export default CryptoStatus
