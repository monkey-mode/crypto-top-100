package models

type Cryptocurrency struct {
	ID                       string  `json:"id"`
	Symbol                   string  `json:"symbol"`
	Name                     string  `json:"name"`
	Image                    string  `json:"image"`
	CurrentPrice             float64 `json:"current_price"`
	MarketCap                int64   `json:"market_cap"`
	MarketRank               int     `json:"market_cap_rank"`
	PriceChangePercentage24h float64 `json:"price_change_percentage_24h"`
	TotalVolume              float64 `json:"total_volume"`
	LastUpdated              string  `json:"last_updated"`
}

type CryptocurrencyDetail struct {
	ID     string `json:"id"`
	Symbol string `json:"symbol"`
	Name   string `json:"name"`
	Image  struct {
		Large string `json:"large"`
		Small string `json:"small"`
		Thumb string `json:"thumb"`
	} `json:"image"`
	Description struct {
		En string `json:"en"`
	} `json:"description"`
	Links struct {
		Homepage []string `json:"homepage"`
		Github   []string `json:"github"`
	} `json:"links"`
	MarketData struct {
		CurrentPrice struct {
			USD float64 `json:"usd"`
		} `json:"current_price"`
		MarketCap struct {
			USD int64 `json:"usd"`
		} `json:"market_cap"`
		TotalVolume struct {
			USD float64 `json:"usd"`
		} `json:"total_volume"`
		PriceChangePercentage24h float64  `json:"price_change_percentage_24h"`
		PriceChangePercentage7d  float64  `json:"price_change_percentage_7d"`
		CirculatingSupply        float64  `json:"circulating_supply"`
		TotalSupply              *float64 `json:"total_supply"`
		MaxSupply                *float64 `json:"max_supply"`
	} `json:"market_data"`
}
