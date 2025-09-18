import { useState, useEffect, RefObject } from 'react';

export const useStickyNav = (headerRef: RefObject<HTMLElement | null>) => {
  const [isSticky, setIsSticky] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const headerHeight = headerRef.current?.offsetHeight || 0;

      if (currentScrollY > headerHeight) {
        setIsSticky(true);

        if (Math.abs(currentScrollY - lastScrollY) > 10) {
          if (currentScrollY > lastScrollY && currentScrollY > headerHeight + 200) {
            setIsNavVisible(false);
          } else {
            setIsNavVisible(true);
          }
        }
      } else {
        setIsSticky(false);
        setIsNavVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, headerRef]);

  return { isSticky, isNavVisible };
};
