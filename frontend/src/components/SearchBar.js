// components/SearchBar.js
// Komponen terkontrol (controlled component) sederhana untuk input pencarian.

import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Cari nama file..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
