import Image from 'next/image'
import { useRouter } from 'next/router'
import { Cryptocurrency } from '../types'

interface CryptoTableProps {
  cryptocurrencies: Cryptocurrency[]
}

export default function CryptoTable({ cryptocurrencies }: CryptoTableProps) {
  const router = useRouter()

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
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {cryptocurrencies.map((crypto) => (
            <tr
              key={crypto.id}
              onClick={() => router.push(`/${crypto.id}`)}
              className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <td className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200">{crypto.market_cap_rank}</td>
              <td className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200">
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
              <td className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200">{crypto.symbol.toUpperCase()}</td>
              <td className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200">${crypto.current_price.toFixed(2)}</td>
              <td className="px-6 py-4 text-gray-900 dark:text-gray-100 transition-colors duration-200">${crypto.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
} 