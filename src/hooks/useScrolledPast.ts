import { useEffect, useState } from 'react';

/** True when the page is scrolled down more than `threshold` pixels. */
export const useScrolledPast = (threshold: number): boolean => {
  const [isPast, setIsPast] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    const onScroll = () => setIsPast(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return isPast;
};
