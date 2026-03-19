import './Search.css'

function Search({ value, onChange }) {
  return (
    <div className="search">
      <span className="search__icon" aria-hidden="true">🔍</span>
      <input
        className="search__input"
        type="text"
        placeholder="Search for a country..."
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search for a country"
      />
      {value && (
        <button
          className="search__clear"
          onClick={() => onChange('')}
          aria-label="Rensa sökning"
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default Search
