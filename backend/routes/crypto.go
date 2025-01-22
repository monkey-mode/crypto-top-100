package routes

import (
	"encoding/json"
	"net/http"

	"crypto-market/services"

	"github.com/gorilla/mux"
)

var cryptoService = services.NewCryptoService()

func GetCryptocurrencies(w http.ResponseWriter, r *http.Request) {
	// Set content type header
	w.Header().Set("Content-Type", "application/json")

	cryptos, err := cryptoService.GetTopCryptocurrencies()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(cryptos)
}

func GetCryptocurrencyDetail(w http.ResponseWriter, r *http.Request) {
	// Set content type header
	w.Header().Set("Content-Type", "application/json")

	vars := mux.Vars(r)
	id := vars["id"]

	crypto, err := cryptoService.GetCryptocurrencyDetail(id)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(crypto)
}
