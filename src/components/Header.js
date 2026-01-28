import React from 'react';
import { Search } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">
        Hello Evano <span className="wave-emoji">👋</span>
      </h1>
      <div className="search-container">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search"
          className="search-input"
        />
      </div>
    </header>
  );
}

export default Header;