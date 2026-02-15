// SearchBar - Filter products using useRef

import { useRef } from "react";

function SearchBar({ onSearch }) {
  const searchRef = useRef(null);

  const handleChange = () => {
    onSearch(searchRef.current.value);
  };

  return (
    <div className="search-bar">
      <input
        ref={searchRef}
        type="text"
        placeholder="Search products..."
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;