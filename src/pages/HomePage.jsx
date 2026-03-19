import { useState, useEffect, useMemo } from 'react'
import CountryCard from '../components/CountryCard'
import Search from '../components/Search'
import Dropdown from '../components/Dropdown'
import './HomePage.css'

function HomePage() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCountries() {
      setLoading(true)
      setError(null)
      try {
        const fields = 'name,flags,population,region,capital,cca3,borders'
        const url = selectedRegion
          ? `https://restcountries.com/v3.1/region/${selectedRegion}?fields=${fields}`
          : `https://restcountries.com/v3.1/all?fields=${fields}`

        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        // Sort alphabetically by common name
        data.sort((a, b) =>
          (a.name?.common || '').localeCompare(b.name?.common || '', 'sv')
        )
        setCountries(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Could not fetch countries. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCountries()
    return () => controller.abort()
  }, [selectedRegion, retryCount])

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return countries
    const q = searchQuery.toLowerCase()
    return countries.filter(c =>
      c.name?.common?.toLowerCase().includes(q)
    )
  }, [countries, searchQuery])

  return (
    <div className="home-page">
      <div className="home-page__controls">
        <Search value={searchQuery} onChange={setSearchQuery} />
        <Dropdown value={selectedRegion} onChange={setSelectedRegion} />
      </div>

      {loading && (
        <div className="home-page__status">
          <div className="spinner" aria-label="Laddar...">
            <div className="spinner__ring"></div>
          </div>
          <p>Loading...</p>
        </div>
      )}

      {error && !loading && (
        <div className="home-page__status home-page__error">
          <p>{error}</p>
          <button
            className="home-page__retry"
            onClick={() => setRetryCount(c => c + 1)}
          >
            Försök igen
          </button>
        </div>
      )}

      {!loading && !error && filteredCountries.length === 0 && (
        <div className="home-page__status">
          <p>Inga länder hittades för "{searchQuery}".</p>
        </div>
      )}

      {!loading && !error && filteredCountries.length > 0 && (
        <>
          <p className="home-page__count">
            Visar {filteredCountries.length} {filteredCountries.length === 1 ? 'land' : 'länder'}
          </p>
          <div className="home-page__grid">
            {filteredCountries.map(country => (
              <CountryCard key={country.cca3 || country.name?.common} country={country} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default HomePage
