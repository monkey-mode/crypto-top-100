import { GetServerSideProps } from 'next'
import { useState } from 'react'
import CryptoTable from '../components/CryptoTable'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import { Cryptocurrency } from '../types'

interface HomeProps {
  cryptocurrencies: Cryptocurrency[]
  error?: string
}

export default function Home({ cryptocurrencies, error }: HomeProps) {
  const [filteredCryptos, setFilteredCryptos] = useState(cryptocurrencies)

  if (error) {
    return (
      <Layout>
        <div className="text-center">
          <p className="text-red-500">{error}</p>
        </div>
      </Layout>
    )
  }

  const handleSearch = (searchTerm: string) => {
    const filtered = cryptocurrencies.filter(
      crypto => 
        crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCryptos(filtered)
  }

  return (
    <Layout>
      <div className="space-y-6">
        <SearchBar onSearch={handleSearch} />
        <CryptoTable cryptocurrencies={filteredCryptos} />
      </div>
    </Layout>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const res = await fetch('http://localhost:8080/api/cryptocurrencies')
    
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.statusText}`)
    }

    const cryptocurrencies = await res.json()

    return {
      props: {
        cryptocurrencies,
      },
    }
  } catch (error) {
    console.error('Error fetching cryptocurrencies:', error)
    return {
      props: {
        cryptocurrencies: [],
        error: 'Failed to load cryptocurrencies. Please try again later.',
      },
    }
  }
} 