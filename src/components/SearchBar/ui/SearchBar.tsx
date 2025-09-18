import React, { useState } from 'react';
import SearchIcon from '@/assets/search.svg?react';
import './style.css';

interface SearchProps {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isDesktop?: boolean;
}

const Search: React.FC<SearchProps> = ({ searchTerm, onSearchChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`search  ${open ? 'search--open' : ''}`}>
      <input
        type="text"
        placeholder="Search posts..."
        value={searchTerm}
        onChange={onSearchChange}
        className="search__input"
        style={{ visibility: open ? 'visible' : 'hidden' }}
        autoFocus={open}
      />
      <button
        type="button"
        className="search__button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle search"
      >
        <SearchIcon className="search__icon" />
      </button>
    </div>
  );
};

export default Search;
