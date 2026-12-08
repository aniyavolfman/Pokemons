/** Scrolls to the top of the page; smooth unless the user prefers reduced motion. */
export const scrollToTop = (): void => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
};
