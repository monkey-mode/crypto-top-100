import { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import DetailView from '../components/DetailView'
import Layout from '../components/Layout'
import { CryptocurrencyDetail } from '../types'

interface DetailPageProps {
  crypto: CryptocurrencyDetail | null
  error?: string
}

export default function DetailPage({ crypto, error }: DetailPageProps) {
  const router = useRouter()

  if (error) {
    return (
      <Layout>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Error</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="text-blue-500 hover:text-blue-600"
          >
            Return to Home
          </button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <DetailView crypto={crypto} />
    </Layout>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  try {
    const res = await fetch(`http://localhost:8080/api/cryptocurrency/${params?.id}`)
    console.log(res)
    
    if (!res.ok) {
      throw new Error(`Failed to fetch cryptocurrency: ${res.statusText}`)
    }

    const crypto = await res.json()

    return {
      props: {
        crypto,
      },
    }
  } catch (error) {
    console.error('Error fetching cryptocurrency:', error)
    return {
      props: {
        crypto: null,
        error: 'Failed to load cryptocurrency details. Please try again later.',
      },
    }
  }
} 