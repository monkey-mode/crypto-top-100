import DOMPurify from 'isomorphic-dompurify'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { CryptocurrencyDetail } from '../types'

interface DetailViewProps {
  crypto: CryptocurrencyDetail | null
}

export default function DetailView({ crypto }: DetailViewProps) {
  const router = useRouter()

  if (!crypto) {
    return (
      <div className="max-w-4xl mx-auto mt-8">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    )
  }

  const sanitizedDescription = DOMPurify.sanitize(crypto.description?.en || '')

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

      <div className="flex items-center mb-6">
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
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-200">Description</h2>
        <div 
          className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 transition-colors duration-200"
          dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
        />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-200">Market Data</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 dark:text-gray-400 transition-colors duration-200">Current Price</p>
            <p className="text-xl text-gray-900 dark:text-white transition-colors duration-200">
              ${crypto.market_data?.current_price?.usd?.toFixed(2) || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400 transition-colors duration-200">Market Cap</p>
            <p className="text-xl text-gray-900 dark:text-white transition-colors duration-200">
              ${crypto.market_data?.market_cap?.usd?.toLocaleString() || 'N/A'}
            </p>
          </div>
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