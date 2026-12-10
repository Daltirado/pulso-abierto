

export type Currency = 'usd' | 'clp' | 'eur'

export interface CryptoPrice {
  id: string
  name: string
  symbol: string
  image: string
  current_price: number
  price_change_percentage_24h: number
}

const API_URL = 'https://api.coingecko.com/api/v3'
const CRYPTO_IDS = ['bitcoin', 'ethereum', 'solana']

const ALLOWED_CRYPTO_IDS = CRYPTO_IDS

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function normalizeCryptoPrice(data: unknown): CryptoPrice {
  if (!isObject(data)) {
    throw new Error('La respuesta de la API no tiene un formato válido.')
  }

  const {
    id,
    name,
    symbol,
    image,
    current_price,
    price_change_percentage_24h,
  } = data

  if (
    typeof id !== 'string' ||
    typeof name !== 'string' ||
    typeof symbol !== 'string' ||
    typeof image !== 'string' ||
    typeof current_price !== 'number' ||
    !Number.isFinite(current_price)
  ) {
    throw new Error('La respuesta contiene datos incompletos o inválidos.')
  }

  return {
    id,
    name,
    symbol,
    image,
    current_price,
    price_change_percentage_24h:
      typeof price_change_percentage_24h === 'number' &&
      Number.isFinite(price_change_percentage_24h)
        ? price_change_percentage_24h
        : 0,
  }
}

async function requestCryptoPrices(
  url: string,
  signal?: AbortSignal,
): Promise<CryptoPrice[]> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(
      `Error al consultar CoinGecko: ${response.status}`,
    )
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('La API devolvió una respuesta inesperada.')
  }

  return data.map(normalizeCryptoPrice)
}

export async function getCryptoPrices(
  currency: Currency,
  signal?: AbortSignal,
): Promise<CryptoPrice[]> {
  const params = new URLSearchParams({
    vs_currency: currency,
    ids: CRYPTO_IDS.join(','),
    order: 'market_cap_desc',
    sparkline: 'false',
    price_change_percentage: '24h',
  })

  const url = `${API_URL}/coins/markets?${params.toString()}`

  return requestCryptoPrices(url, signal)
}

export async function getCryptoById(
  id: string,
  currency: Currency,
  signal?: AbortSignal,
): Promise<CryptoPrice | null> {
  if (!ALLOWED_CRYPTO_IDS.includes(id)) {
    return null
  }

  const params = new URLSearchParams({
    vs_currency: currency,
    ids: id,
    order: 'market_cap_desc',
    sparkline: 'false',
    price_change_percentage: '24h',
  })

  const url = `${API_URL}/coins/markets?${params.toString()}`

  const data = await requestCryptoPrices(url, signal)

  return data[0] ?? null
}
