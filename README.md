# Cryptocurrency Market Data Application

A full-stack web application that displays real-time cryptocurrency market data using the CoinGecko API. The application features a responsive design with dark/light mode support, real-time search functionality, and detailed cryptocurrency information.

![Cryptocurrency Market Data App]

## Features

- 💰 Real-time cryptocurrency market data from CoinGecko API
- 🔍 Instant search functionality for cryptocurrencies
- 🌓 Dark/Light theme support
- 📱 Responsive design for all devices
- 🚀 Server-side rendering with Next.js
- 💾 Caching system for optimized API calls

## Tech Stack

### Frontend
- **Next.js** - React framework for production
- **TypeScript** - Static type checking
- **Tailwind CSS** - Utility-first CSS framework
- **next-themes** - Theme management
- **DOMPurify** - XSS protection for HTML content

### Backend
- **Go (Golang)** - Backend server
- **Gorilla Mux** - HTTP router
- **In-memory Cache** - Custom implementation for API response caching
- **CoinGecko API** - Cryptocurrency data source

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- Go (v1.20 or later)
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/crypto-market.git
cd crypto-market
```

2. Backend Setup:
```bash
cd backend
go mod tidy
go run main.go
```
The backend server will start at `http://localhost:8080`

3. Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```
The frontend application will be available at `http://localhost:3000`

## Project Structure

```
├── backend/
│   ├── main.go           # Entry point
│   ├── routes/           # API routes
│   │   └── crypto.go     # Cryptocurrency endpoints
│   ├── services/         # Business logic
│   │   └── coingecko.go  # CoinGecko API integration
│   ├── models/           # Data models
│   │   └── crypto.go     # Cryptocurrency types
│   └── utils/            # Helper functions
│       └── cache.go      # Caching implementation
│
└── frontend/
    ├── components/       # React components
    │   ├── CryptoTable.tsx
    │   ├── DetailView.tsx
    │   ├── Layout.tsx
    │   └── SearchBar.tsx
    ├── pages/           # Next.js pages
    │   ├── index.tsx    # Home page
    │   └── [id].tsx     # Detail page
    ├── styles/          # CSS styles
    ├── types/           # TypeScript types
    └── public/          # Static assets
```

## API Endpoints

### `/api/cryptocurrencies`
- Method: `GET`
- Description: Retrieves top 100 cryptocurrencies by market cap
- Response: Array of cryptocurrency objects with basic information

### `/api/cryptocurrency/{id}`
- Method: `GET`
- Description: Retrieves detailed information about a specific cryptocurrency
- Parameters: `id` - Cryptocurrency identifier
- Response: Detailed cryptocurrency object with additional information

## Features in Detail

### Market List Page
- Display top 100 cryptocurrencies
- Real-time search functionality
- Responsive table with cryptocurrency information
- Click-through to detailed view

### Detail Page
- Comprehensive cryptocurrency information
- Price and market cap data
- Description with HTML support
- External links
- Back navigation

### Theme Support
- Light/Dark mode toggle
- System preference detection
- Smooth theme transitions

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [CoinGecko API](https://www.coingecko.com/en/api) for cryptocurrency data
- [Next.js](https://nextjs.org/) for the frontend framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Go](https://golang.org/) for the backend implementation 