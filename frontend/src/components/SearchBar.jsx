import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchPath, setSearchPath, handleSearch, darkMode }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          value={searchPath}
          onChange={(e) => setSearchPath(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search by path (e.g., $.user.address.city or $.items[0].name)"
          className="search-input"
        />
      </div>
      <button onClick={handleSearch} className="search-btn">
        Search
      </button>
    </div>
  );
};

export default SearchBar;
