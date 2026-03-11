import Image from 'next/image'
import { useRouter } from 'next/router'
import { useWatchlist } from '../contexts/WatchlistContext'
import { Cryptocurrency } from '../types'

interface CryptoTableProps {
  cryptocurrencies: Cryptocurrency[]
}

export default function CryptoTable({ cryptocurrencies }: CryptoTableProps) {
  const router = useRouter()
  const { isWatched, toggleWatchlist } = useWatchlist()

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow transition-colors duration-200">
      <table className="min-w-full">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Rank</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Asset</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Symbol</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Price (USD)</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Market Cap</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-colors duration-200">Watch</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {cryptocurrencies.map((crypto) => (
            <tr
              key={crypto.id}
              className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <td
                onClick={() => router.push(`/${crypto.id}`)}
                className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200 cursor-pointer"
              >
                {crypto.market_cap_rank}
              </td>
              <td
                onClick={() => router.push(`/${crypto.id}`)}
                className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200 cursor-pointer"
              >
                <div className="flex items-center">
                  <Image
                    src={crypto.image}
                    alt={crypto.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="ml-2">{crypto.name}</span>
                </div>
              </td>
              <td
                onClick={() => router.push(`/${crypto.id}`)}
                className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200 cursor-pointer"
              >
                {crypto.symbol.toUpperCase()}
              </td>
              <td
                onClick={() => router.push(`/${crypto.id}`)}
                className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200 cursor-pointer"
              >
                ${crypto.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td
                onClick={() => router.push(`/${crypto.id}`)}
                className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200 cursor-pointer"
              >
                ${crypto.market_cap.toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleWatchlist(crypto)
                  }}
                  aria-label={isWatched(crypto.id) ? 'Remove from watchlist' : 'Add to watchlist'}
                  className="p-1 rounded-full transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 transition-colors duration-200 ${
                      isWatched(crypto.id)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-400 dark:text-gray-500 fill-none'
                    }`}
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
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
