package main

import (
	"log"
	"net/http"

	"crypto-market/routes"

	"github.com/gorilla/mux"
)

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	router := mux.NewRouter()
	router.Use(corsMiddleware)

	// Register routes
	registerRoutes(router)

	// Start server
	log.Println("Server starting on :8080")
	if err := http.ListenAndServe(":8080", router); err != nil {
		log.Fatal(err)
	}
}

func registerRoutes(r *mux.Router) {
	r.HandleFunc("/api/cryptocurrencies", routes.GetCryptocurrencies).Methods("GET", "OPTIONS")
	r.HandleFunc("/api/cryptocurrency/{id}", routes.GetCryptocurrencyDetail).Methods("GET", "OPTIONS")
}
