import React from "react";

function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
