

import type { Currency } from '../../services/cryptoService'

interface ConsultationFormProps {
  searchTerm: string
  currency: Currency
  searchTermError?: string
  currencyError?: string
  onSearchTermChange: (value: string) => void
  onCurrencyChange: (value: Currency) => void
  onSubmit: () => void
}

function ConsultationForm({
  searchTerm,
  currency,
  searchTermError,
  currencyError,
  onSearchTermChange,
  onCurrencyChange,
  onSubmit,
}: ConsultationFormProps) {
  return (
    <form
      className="consultation-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
      noValidate
    >
      <div className="consultation-form__field">
        <label htmlFor="crypto-search">Criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Ej. Bitcoin"
          aria-invalid={Boolean(searchTermError)}
          aria-describedby={searchTermError ? 'search-error' : undefined}
        />
        {searchTermError && (
          <span id="search-error" className="form-error" role="alert">
            {searchTermError}
          </span>
        )}
      </div>

      <div className="consultation-form__field">
        <label htmlFor="crypto-currency">Moneda de cotización</label>
        <select
          id="crypto-currency"
          value={currency}
          onChange={(event) =>
            onCurrencyChange(event.target.value as Currency)
          }
          aria-invalid={Boolean(currencyError)}
          aria-describedby={currencyError ? 'currency-error' : undefined}
        >
          <option value="usd">Dólar estadounidense (USD)</option>
          <option value="clp">Peso chileno (CLP)</option>
          <option value="eur">Euro (EUR)</option>
        </select>
        {currencyError && (
          <span id="currency-error" className="form-error" role="alert">
            {currencyError}
          </span>
        )}
      </div>

      <button type="submit">Consultar precios</button>
    </form>
  )
}

export default ConsultationForm
