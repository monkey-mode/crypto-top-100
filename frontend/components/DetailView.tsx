import DOMPurify from 'isomorphic-dompurify'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useWatchlist } from '../contexts/WatchlistContext'
import { CryptocurrencyDetail } from '../types'

interface DetailViewProps {
  crypto: CryptocurrencyDetail | null
}

function PriceChange({ value }: { value: number | undefined }) {
  if (value === undefined || value === null) return <span className="text-gray-400">N/A</span>
  const positive = value >= 0
  return (
    <span className={positive ? 'text-green-500' : 'text-red-500'}>
      {positive ? '+' : ''}{value.toFixed(2)}%
    </span>
  )
}

function StatCard({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-200">{label}</p>
      <p className="text-lg font-medium text-gray-900 dark:text-white transition-colors duration-200">{value}</p>
    </div>
  )
}

export default function DetailView({ crypto }: DetailViewProps) {
  const router = useRouter()
  const { isWatched, toggleWatchlist } = useWatchlist()

  if (!crypto) {
    return (
      <div className="max-w-4xl mx-auto mt-8">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    )
  }

  const sanitizedDescription = DOMPurify.sanitize(crypto.description?.en || '')

  const cryptoSummary = {
    id: crypto.id,
    symbol: crypto.symbol,
    name: crypto.name,
    image: crypto.image.large,
    current_price: crypto.market_data?.current_price?.usd ?? 0,
    market_cap: crypto.market_data?.market_cap?.usd ?? 0,
    market_cap_rank: 0,
    price_change_percentage_24h: crypto.market_data?.price_change_percentage_24h ?? 0,
    total_volume: crypto.market_data?.total_volume?.usd ?? 0,
    last_updated: '',
  }

  const watched = isWatched(crypto.id)

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <button
        onClick={() => router.push('/')}
        className="mb-6 flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
        Back to List
      </button>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Image
            src={crypto.image.large}
            alt={crypto.name}
            width={64}
            height={64}
            className="rounded-full"
          />
          <h1 className="text-3xl font-bold ml-4 text-gray-900 dark:text-white transition-colors duration-200">
            {crypto.name} ({crypto.symbol?.toUpperCase()})
          </h1>
        </div>
        <button
          onClick={() => toggleWatchlist(cryptoSummary)}
          aria-label={watched ? 'Remove from watchlist' : 'Add to watchlist'}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
            watched
              ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 ${watched ? 'fill-yellow-400 text-yellow-400' : 'fill-none text-current'}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
          {watched ? 'Watching' : 'Watch'}
        </button>
      </div>

      {sanitizedDescription && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6 transition-colors duration-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-200">Description</h2>
          <div
            className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 transition-colors duration-200"
            dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
          />
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-200">Market Data</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          <StatCard
            label="Current Price"
            value={`$${crypto.market_data?.current_price?.usd?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}`}
          />
          <StatCard
            label="Market Cap"
            value={`$${crypto.market_data?.market_cap?.usd?.toLocaleString() ?? 'N/A'}`}
          />
          <StatCard
            label="24h Volume"
            value={`$${crypto.market_data?.total_volume?.usd?.toLocaleString() ?? 'N/A'}`}
          />
          <StatCard
            label="24h Change"
            value={<PriceChange value={crypto.market_data?.price_change_percentage_24h} />}
          />
          <StatCard
            label="7d Change"
            value={<PriceChange value={crypto.market_data?.price_change_percentage_7d} />}
          />
          <StatCard
            label="Circulating Supply"
            value={crypto.market_data?.circulating_supply
              ? crypto.market_data.circulating_supply.toLocaleString(undefined, { maximumFractionDigits: 0 })
              : 'N/A'}
          />
          {crypto.market_data?.max_supply != null && (
            <StatCard
              label="Max Supply"
              value={crypto.market_data.max_supply.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            />
          )}
        </div>
      </div>

      {crypto.links?.homepage && crypto.links.homepage.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-200">Links</h2>
          <div className="space-y-2">
            {crypto.links.homepage.map((link, index) => (
              link && (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 block transition-colors duration-200"
                >
                  {link}
                </a>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  )
} 