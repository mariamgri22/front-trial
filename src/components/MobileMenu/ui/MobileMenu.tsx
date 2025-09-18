import React, { useState } from 'react';
import Close from '@/assets/close.svg?react';
import Logo from '@/assets/logo.svg?react';
import DownArrow from '@/assets/chevron-down.svg?react'; // or your icon
import './style.css';
import { menuItems } from '@/shared/constants/menu';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [visible, setVisible] = React.useState(isOpen);

  React.useEffect(() => {
    if (isOpen) {
      setVisible(true);
    }
  }, [isOpen]);

  const handleAnimationEnd = () => {
    if (!isOpen) {
      setVisible(false);
    }
  };
  const handleSubMenuToggle = (label: string) =>
    setActiveSubMenu((prev) => (prev === label ? null : label));
  return (
    <>
      {visible && (
        <div className={`mobile-menu-overlay ${isOpen ? 'show' : 'hide'}`} onClick={onClose}>
          <div
            className={`mobile-menu ${isOpen ? 'slide-in' : 'slide-out'}`}
            onAnimationEnd={handleAnimationEnd}
            onClick={(e) => e.stopPropagation()} 
          >
            <div className="mobile-menu__header">
              <Logo />
              <button
                className="mobile-menu__close"
                onClick={onClose}
                aria-label="Close mobile menu"
              >
                <Close />
              </button>
            </div>

            <nav className="mobile-menu__nav">
              {menuItems.map((item, index) => (
                <div key={index} className="mobile-menu__item">
                  <button
                    onClick={() => handleSubMenuToggle(item.label)}
                    className={`mobile-menu__link ${
                      item.active ? 'mobile-menu__link--active' : ''
                    }`}
                  >
                    {item.label}
                    {item.dropdown && <DownArrow className="mobile-menu__icon" />}
                  </button>
                  {item.dropdown && (
                    <div
                      className={`mobile-menu__dropdown ${
                        activeSubMenu === item.label ? 'mobile-submenu--active' : ''
                      }`}
                    >
                      {item.dropdown.map((sub, i) => (
                        <a key={i} href={sub.link} className="mobile-menu__dropdown-item">
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
