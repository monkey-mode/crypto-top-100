export interface Cryptocurrency {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  total_volume: number
  last_updated: string
}

export interface CryptocurrencyDetail {
  id: string
  symbol: string
  name: string
  image: {
    large: string
    small: string
    thumb: string
  }
  description: {
    en: string
  }
  links: {
    homepage: string[]
    github: string[]
  }
  market_data: {
    current_price: {
      usd: number
    }
    market_cap: {
      usd: number
    }
    total_volume: {
      usd: number
    }
    price_change_percentage_24h: number
    price_change_percentage_7d: number
    circulating_supply: number
    total_supply: number | null
    max_supply: number | null
  }
} 