import { useState, useRef, useEffect } from 'react'
import './Dropdown.css'

const REGIONS = ['Africa', 'America', 'Asia', 'Europe', 'Oceania']

function Dropdown({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (region) => {
    onChange(region === value ? '' : region)
    setOpen(false)
  }

  return (
    <div className="dropdown" ref={ref}>
      <button
        className="dropdown__trigger"
        onClick={() => setOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || 'Filter by Region'}</span>
        <span className={`dropdown__arrow ${open ? 'dropdown__arrow--open' : ''}`}>▾</span>
      </button>

      {open && (
        <ul className="dropdown__menu" role="listbox">
          {value && (
            <li
              className="dropdown__item dropdown__item--clear"
              role="option"
              onClick={() => { onChange(''); setOpen(false) }}
            >
              Show all regions
            </li>
          )}
          {REGIONS.map(region => (
            <li
              key={region}
              className={`dropdown__item ${value === region ? 'dropdown__item--selected' : ''}`}
              role="option"
              aria-selected={value === region}
              onClick={() => handleSelect(region)}
            >
              {region}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dropdown
