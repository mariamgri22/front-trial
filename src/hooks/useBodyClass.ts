import { useEffect } from 'react';

export const useBodyClass = (classes: string[]) => {
  useEffect(() => {
    classes.forEach((cls) => document.body.classList.add(cls));

    return () => {
      classes.forEach((cls) => document.body.classList.remove(cls));
    };
  }, [classes]);
};
