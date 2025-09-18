import Search from '@/components/SearchBar';
import React from 'react';
import Logo from '@/assets/logo.svg?react';
import Menu from '@/assets/menu.svg?react';
import './style.css';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  toggleMobileMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, onSearchChange, toggleMobileMenu }) => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__content">
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            <Menu />
          </button>

          <div className="logo">
            <Logo />
          </div>

          <div className="header__search">
            <Search searchTerm={searchTerm} onSearchChange={onSearchChange} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
