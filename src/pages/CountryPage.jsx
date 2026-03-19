import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './CountryPage.css'

function CountryPage() {
  const { name } = useParams()
  const navigate = useNavigate()
  const [country, setCountry] = useState(null)
  const [borders, setBorders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCountry() {
      setLoading(true)
      setError(null)
      setCountry(null)
      setBorders([])

      try {
        const decodedName = decodeURIComponent(name)
        const fields = 'name,flags,population,region,subregion,capital,tld,currencies,languages,borders'
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(decodedName)}?fullText=true&fields=${fields}`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        const found = data[0]
        setCountry(found)

        // Fetch border countries by their alpha codes
        if (found.borders && found.borders.length > 0) {
          const codes = found.borders.join(',')
          const borderRes = await fetch(
            `https://restcountries.com/v3.1/alpha?codes=${codes}&fields=name,cca3`,
            { signal: controller.signal }
          )
          if (borderRes.ok) {
            const borderData = await borderRes.json()
            setBorders(borderData)
          }
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Could not find country. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCountry()
    return () => controller.abort()
  }, [name])

  if (loading) {
    return (
      <div className="country-page">
        <div className="country-page__loading">
          <div className="spinner">
            <div className="spinner__ring"></div>
          </div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (error || !country) {
    return (
      <div className="country-page">
        <div className="country-page__error-state">
          <p>{error || 'Country not found.'}</p>
          <button className="country-page__back-btn" onClick={() => navigate(-1)}>
            ← Gå tillbaka
          </button>
        </div>
      </div>
    )
  }

  const {
    name: countryName,
    flags,
    population,
    region,
    subregion,
    capital,
    tld,
    currencies,
    languages,
    nativeName,
  } = country

  const commonName = countryName?.common || 'Okänt'
  const flagUrl = flags?.svg || flags?.png || ''
  const flagAlt = flags?.alt || `Flagga för ${commonName}`
  const capitalCity = capital?.[0] || 'N/A'
  const formattedPopulation = population?.toLocaleString('en-US') || 'N/A'

  // Native name: pick the first entry
  const nativeNameValue = nativeName
    ? Object.values(nativeName)[0]?.common || 'N/A'
    : 'N/A'

  // Top level domain
  const tldValue = tld?.join(', ') || 'N/A'

  // Currencies
  const currenciesValue = currencies
    ? Object.values(currencies).map(c => c.name).join(', ')
    : 'N/A'

  // Languages
  const languagesValue = languages
    ? Object.values(languages).join(', ')
    : 'N/A'

  return (
    <div className="country-page">
      <button className="country-page__back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="country-page__content">
        <div className="country-page__flag-wrapper">
          <img
            src={flagUrl}
            alt={flagAlt}
            className="country-page__flag"
          />
        </div>

        <div className="country-page__details">
          <h1 className="country-page__name">{commonName}</h1>

          <div className="country-page__info-grid">
            <div className="country-page__info-col">
              <p><span className="country-page__label">Population: </span><span className="country-page__value">{formattedPopulation}</span></p>
              <p><span className="country-page__label">Region: </span><span className="country-page__value">{region || 'N/A'}</span></p>
              <p><span className="country-page__label">Capital: </span><span className="country-page__value">{capitalCity}</span></p>
              <p><span className="country-page__label">Native name: </span><span className="country-page__value">{nativeNameValue}</span></p>
            </div>

            <div className="country-page__info-col">
              <p><span className="country-page__label">Top Level Domain: </span><span className="country-page__value">{tldValue}</span></p>
              <p><span className="country-page__label">Currencies: </span><span className="country-page__value">{currenciesValue}</span></p>
              <p><span className="country-page__label">Language: </span><span className="country-page__value">{languagesValue}</span></p>
            </div>
          </div>

          {borders.length > 0 && (
            <div className="country-page__borders">
              <h2 className="country-page__borders-title">Border Countries:</h2>
              <div className="country-page__border-list">
                {borders.map(b => (
                  <Link
                    key={b.cca3}
                    to={`/${encodeURIComponent(b.name?.common)}`}
                    className="country-page__border-btn"
                  >
                    {b.name?.common}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {country.borders && country.borders.length === 0 && (
            <div className="country-page__borders">
              <h2 className="country-page__borders-title">Border Countries:</h2>
              <p className="country-page__value">No border countries</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CountryPage
