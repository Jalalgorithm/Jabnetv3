import { useEffect, useState } from 'react';

/** Returns the id of the last section whose top has scrolled past `offset` px. */
export const useActiveSection = (ids: readonly string[], offset = 130): string => {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < offset) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, offset]);
  return active;
};
