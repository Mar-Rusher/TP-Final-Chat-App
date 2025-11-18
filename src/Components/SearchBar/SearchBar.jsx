import React from 'react'
import './SearchBar.css'

const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Buscar contacto…"
        onChange={e => onSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
