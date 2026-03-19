import { Link } from 'react-router-dom'
import './CountryCard.css'

function CountryCard({ country }) {
  const {
    name,
    flags,
    population,
    region,
    capital,
  } = country

  const countryName = name?.common || 'Unknown'
  const flagUrl = flags?.svg || flags?.png || ''
  const flagAlt = flags?.alt || `Flag of ${countryName}`
  const capitalCity = capital?.[0] || 'N/A'
  const formattedPopulation = population?.toLocaleString('en-US') || 'N/A'

  return (
    <Link to={`/${encodeURIComponent(countryName)}`} className="country-card">
      <div className="country-card__flag-wrapper">
        <img
          src={flagUrl}
          alt={flagAlt}
          className="country-card__flag"
          loading="lazy"
        />
      </div>
      <div className="country-card__info">
        <h2 className="country-card__name">{countryName}</h2>
        <ul className="country-card__details">
          <li>
            <span className="country-card__label">Population: </span>
            <span className="country-card__value">{formattedPopulation}</span>
          </li>
          <li>
            <span className="country-card__label">Region: </span>
            <span className="country-card__value">{region || 'N/A'}</span>
          </li>
          <li>
            <span className="country-card__label">Capital: </span>
            <span className="country-card__value">{capitalCity}</span>
          </li>
        </ul>
      </div>
    </Link>
  )
}

export default CountryCard
