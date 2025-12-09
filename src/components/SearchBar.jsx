import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search books..."
      value={query}
      onChange={handleSearch}
      className="border p-2 w-full mb-4"
    />
  );
}

export default SearchBar;