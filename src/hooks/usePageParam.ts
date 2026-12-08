import { useCallback, useEffect, useState } from 'react';

const PARAM = 'page';

const readPage = (): number => {
  const value = Number(new URLSearchParams(window.location.search).get(PARAM));
  return Number.isInteger(value) && value > 0 ? value : 1;
};

/** Keeps the current page number in the `?page=` query string. */
export const usePageParam = (): [number, (page: number, replace?: boolean) => void] => {
  const [page, setPageState] = useState(readPage);

  useEffect(() => {
    const onPopState = () => setPageState(readPage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setPage = useCallback((next: number, replace = false) => {
    // Same page: no new history entry, no state change.
    if (next === readPage()) return;

    const url = new URL(window.location.href);
    if (next === 1) url.searchParams.delete(PARAM);
    else url.searchParams.set(PARAM, String(next));

    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    setPageState(next);
  }, []);

  return [page, setPage];
};
