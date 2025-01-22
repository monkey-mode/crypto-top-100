package main

import (
	"log"
	"net/http"

	"crypto-market/routes"

	"github.com/gorilla/mux"
)

func main() {
	router := mux.NewRouter()

	// Register routes
	registerRoutes(router)

	// Start server
	log.Println("Server starting on :8080")
	if err := http.ListenAndServe(":8080", router); err != nil {
		log.Fatal(err)
	}
}

func registerRoutes(r *mux.Router) {
	r.HandleFunc("/api/cryptocurrencies", routes.GetCryptocurrencies).Methods("GET")
	r.HandleFunc("/api/cryptocurrency/{id}", routes.GetCryptocurrencyDetail).Methods("GET")
}
