package services

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"

	"crypto-market/models"
	"crypto-market/utils"
)

const (
	baseURL = "https://api.coingecko.com/api/v3"
)

type CryptoService struct {
	cache *utils.Cache
}

func NewCryptoService() *CryptoService {
	return &CryptoService{
		cache: utils.NewCache(),
	}
}

func (s *CryptoService) GetTopCryptocurrencies() ([]models.Cryptocurrency, error) {
	cacheKey := "top_cryptos"

	// Check cache first
	if cached, found := s.cache.Get(cacheKey); found {
		return cached.([]models.Cryptocurrency), nil
	}

	// Fetch from CoinGecko with image data
	url := fmt.Sprintf("%s/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false", baseURL)
	resp, err := http.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	// Read and log the response body
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}

	var cryptos []models.Cryptocurrency
	if err := json.Unmarshal(body, &cryptos); err != nil {
		return nil, fmt.Errorf("failed to parse response: %v", err)
	}

	// Cache the results
	s.cache.Set(cacheKey, cryptos, 5*time.Minute)

	return cryptos, nil
}

func (s *CryptoService) GetCryptocurrencyDetail(id string) (*models.CryptocurrencyDetail, error) {
	cacheKey := fmt.Sprintf("crypto_detail_%s", id)

	// Check cache first
	if cached, found := s.cache.Get(cacheKey); found {
		return cached.(*models.CryptocurrencyDetail), nil
	}

	// Fetch from CoinGecko with image data
	url := fmt.Sprintf("%s/coins/%s?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false", baseURL, id)
	resp, err := http.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	// Read and log the response body
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}

	var detail models.CryptocurrencyDetail
	if err := json.Unmarshal(body, &detail); err != nil {
		return nil, fmt.Errorf("failed to parse response: %v", err)
	}

	// Cache the results
	s.cache.Set(cacheKey, &detail, 5*time.Minute)

	return &detail, nil
}
