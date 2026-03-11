import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Cryptocurrency } from '../types'

interface WatchlistContextType {
  watchlist: Cryptocurrency[]
  isWatched: (id: string) => boolean
  addToWatchlist: (crypto: Cryptocurrency) => void
  removeFromWatchlist: (id: string) => void
  toggleWatchlist: (crypto: Cryptocurrency) => void
}

const WatchlistContext = createContext<WatchlistContextType | null>(null)

const STORAGE_KEY = 'crypto_watchlist'

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [watchlist, setWatchlist] = useState<Cryptocurrency[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setWatchlist(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  const persist = (items: Cryptocurrency[]) => {
    setWatchlist(items)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }

  const isWatched = useCallback((id: string) => watchlist.some(c => c.id === id), [watchlist])

  const addToWatchlist = useCallback((crypto: Cryptocurrency) => {
    setWatchlist(prev => {
      if (prev.some(c => c.id === crypto.id)) return prev
      const next = [...prev, crypto]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const removeFromWatchlist = useCallback((id: string) => {
    setWatchlist(prev => {
      const next = prev.filter(c => c.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const toggleWatchlist = useCallback((crypto: Cryptocurrency) => {
    setWatchlist(prev => {
      const exists = prev.some(c => c.id === crypto.id)
      const next = exists ? prev.filter(c => c.id !== crypto.id) : [...prev, crypto]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <WatchlistContext.Provider value={{ watchlist, isWatched, addToWatchlist, removeFromWatchlist, toggleWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext)
  if (!ctx) throw new Error('useWatchlist must be used within WatchlistProvider')
  return ctx
}
