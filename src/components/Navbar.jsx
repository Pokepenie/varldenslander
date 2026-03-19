import { Link } from 'react-router-dom'
import logoLight from '../assets/techover-logo-light.png'
import logoDark from '../assets/techover-logo-dark.png'
import './Navbar.css'

function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__title">
          The Flag App
        </Link>
        <img
          src={darkMode ? logoLight : logoDark}
          alt="Techover"
          className="navbar__logo"
        />
        <button className="navbar__toggle" onClick={toggleDarkMode} aria-label="Toggle dark mode">
          <span className="navbar__moon-icon" aria-hidden="true">{darkMode ? '☀' : '☽'}</span>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
