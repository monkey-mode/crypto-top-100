## Test Stack Documentation: Cryptocurrency Market Data Application

### Overview
This document outlines the tech stack and approach for building a cryptocurrency market data application. The stack includes:
- **Frontend**: Next.js (React Framework)
- **Backend**: Go (Golang)
- **Database**: SQLite

### Architecture
The application is split into two main components:
1. **Frontend (Next.js)**: Handles user interactions and displays data fetched from the backend.
2. **Backend (Go)**: Manages API communication with CoinGecko, caching, and database operations.

### Backend
#### Features:
- Implement a RESTful API in Go.
- Use the CoinGecko API to fetch cryptocurrency data.
- Endpoints:
  - `/cryptocurrencies`: Retrieve the top 100 cryptocurrencies by market capitalization.
  - `/cryptocurrency/:id`: Fetch detailed information about a specific cryptocurrency.
- Use caching (e.g., an in-memory cache or a library like GoCache) to optimize API calls.
- Store cached responses or user-specific data in SQLite.

#### Key Packages:
- `net/http`: For building RESTful endpoints.
- `encoding/json`: For JSON processing.
- `github.com/mattn/go-sqlite3`: SQLite driver for Go.
- `github.com/patrickmn/go-cache`: Simple in-memory cache.

#### Folder Structure:
```
backend/
|-- main.go          # Entry point
|-- routes/          # API routes
|   |-- crypto.go    # Cryptocurrency endpoints
|-- services/        # Business logic
|   |-- coingecko.go # Integration with CoinGecko API
|-- models/          # Database models
|   |-- crypto.go    # SQLite schema and queries
|-- utils/           # Helper functions (e.g., cache)
```

### Frontend
#### Features:
- Build a responsive UI using Next.js.
- Pages:
  - **Market List Page**: Table/grid displaying top 100 cryptocurrencies (name, symbol, price, and market rank).
  - **Detail Page**: Displays detailed information about a selected cryptocurrency (description, historical data, external links).
- Search functionality to filter cryptocurrencies.
- Theme support (Dark Mode & Light Mode).

#### Key Libraries:
- `axios`: For making API requests to the backend.
- `react-table`: For creating a responsive table.
- `tailwindcss` or `styled-components`: For styling.
- `next-themes`: For dark/light mode support.

#### Folder Structure:
```
frontend/
|-- pages/                # Next.js pages
|   |-- index.js          # Market List Page
|   |-- [id].js           # Detail Page
|-- components/           # Reusable UI components
|   |-- Navbar.js         # Top navigation bar
|   |-- CryptoTable.js    # Table for cryptocurrency list
|   |-- DetailView.js     # Detailed information view
|-- styles/               # Custom styles or Tailwind config
|-- utils/                # Helper functions (e.g., API handlers)
|-- public/               # Static assets
```

### Database
#### Features:
- Use SQLite for lightweight, file-based storage.
- Tables:
  - **Cryptocurrencies**: Cache data for the top 100 cryptocurrencies.
    - `id`: Primary key (UUID or API ID).
    - `name`: Cryptocurrency name.
    - `symbol`: Cryptocurrency symbol.
    - `price`: Current price.
    - `market_rank`: Rank by market capitalization.
    - `last_updated`: Timestamp of the last update.
- SQLite file: `data/cryptomarket.db`.

### Integration
- Frontend fetches data from the backend using Axios.
- Backend fetches data from the CoinGecko API and caches it.
- SQLite stores cached cryptocurrency data.

### Development Environment
#### Prerequisites:
- Node.js (for Next.js frontend)
- Go 1.20+ (for backend)
- SQLite3

#### Running the Application:
1. **Backend**:
   - Navigate to the `backend` folder.
   - Run `go run main.go`.
   - The API will be available at `http://localhost:8080`.

2. **Frontend**:
   - Navigate to the `frontend` folder.
   - Run `npm install` to install dependencies.
   - Run `npm run dev` to start the Next.js development server.
   - The app will be available at `http://localhost:3000`.

#### Workflow:
- Backend handles API requests, caches responses, and interacts with SQLite.
- Frontend fetches data from the backend and displays it in a user-friendly format.

### Deployment
- **Frontend**: Deploy the Next.js app on Vercel or Netlify.
- **Backend**: Deploy the Go service on a cloud provider (e.g., Google Cloud Run, AWS).
- **Database**: Use SQLite in production with proper file-based backups or migrate to a managed database like PostgreSQL for scalability.

### Future Enhancements
- Add WebSocket support for real-time price updates.
- Implement user authentication and preferences.
- Expand the database schema to include user-specific data (e.g., watchlists).
- Use Docker to containerize the application.

