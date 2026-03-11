import { ThemeProvider } from 'next-themes'
import type { AppProps } from 'next/app'
import { WatchlistProvider } from '../contexts/WatchlistContext'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class">
      <WatchlistProvider>
        <Component {...pageProps} />
      </WatchlistProvider>
    </ThemeProvider>
  )
}
