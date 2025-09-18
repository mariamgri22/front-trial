import React from 'react';
import ChevronDown from '@/assets/chevron-down.svg?react';
import ChevronRight from '@/assets/chevron-right.svg?react';
import './style.css';
import { menuItems } from '@/shared/constants/menu';

interface NavProps {
  isSticky: boolean;
  isNavVisible: boolean;
}

const Nav: React.FC<NavProps> = ({ isSticky, isNavVisible }) => (
  <nav
    className={`nav nav--desktop ${isSticky ? 'nav--sticky' : ''} ${isSticky && !isNavVisible ? 'nav--hidden' : ''}`}
  >
    <div className="nav__container">
      <div className="nav__content">
        {menuItems.map((item, index) => (
          <div key={index} className="nav__item">
            <a href={item.link || '#'} className={`nav__link `}>
              {item.label} {item.dropdown && <ChevronDown className="nav__icon" />}
            </a>
            {item.dropdown && (
              <div className="dropdown">
                {item.dropdown.map((dropItem, dropIndex) => (
                  <div key={dropIndex} className="dropdown__row">
                    <a href={dropItem.link} className="dropdown__item">
                      <span className="dropdown__text">{dropItem.label}</span>
                      <ChevronRight />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </nav>
);

export default Nav;
