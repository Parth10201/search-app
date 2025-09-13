import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, onSearchBarClick, isExpanded }) => {
  const handleClear = () => {
    setSearchQuery('');
  };

  const handleInputClick = (e) => {
    e.stopPropagation();
    onSearchBarClick();
  };

  return (
    <div className="search-bar" onClick={handleInputClick}>
      <div className="search-input-container">
        <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClick={handleInputClick}
        />
        {searchQuery && isExpanded && (
          <button className="clear-button" onClick={handleClear}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
