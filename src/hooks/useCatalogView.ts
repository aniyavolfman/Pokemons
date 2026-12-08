import { useCallback, useEffect, useState } from 'react';
import type { Pokemon } from '../types/pokemon';
import { normalizeQuery } from '../utils/filterPokemonsByName';
import type { LoadError } from '../utils/loadError';
import { PAGE_SIZE } from '../utils/pokemonApi';
import { useDebouncedValue } from './useDebouncedValue';
import { usePageParam } from './usePageParam';
import { usePokemonList } from './usePokemonList';
import { usePokemonSearch } from './usePokemonSearch';

const SEARCH_DELAY_MS = 300;

interface CatalogView {
  query: string;
  setQuery: (value: string) => void;
  /** The query the shown results belong to; empty when the catalog is shown. */
  searchedQuery: string;
  pokemons: Pokemon[];
  isLoading: boolean;
  error: LoadError | null;
  retry: () => void;
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
}

/** Shows the paged catalog, or the search results when the search query is not empty. */
export const useCatalogView = (): CatalogView => {
  const [page, setPage] = usePageParam();
  const [query, setQuery] = useState('');
  // The results page belongs to the query it was chosen for: a new query starts at page 1.
  const [searchPageState, setSearchPageState] = useState({ query: '', page: 1 });
  const debouncedQuery = useDebouncedValue(query, SEARCH_DELAY_MS);
  const isSearching = normalizeQuery(debouncedQuery) !== '';
  const searchPage = searchPageState.query === debouncedQuery ? searchPageState.page : 1;

  const catalog = usePokemonList(page);
  const search = usePokemonSearch(debouncedQuery, searchPage);
  const catalogTotalPages = Math.ceil(catalog.totalCount / PAGE_SIZE);

  // A page number past the end (e.g. typed into the URL) goes to the last page.
  useEffect(() => {
    if (catalogTotalPages > 0 && page > catalogTotalPages) setPage(catalogTotalPages, true);
  }, [page, catalogTotalPages, setPage]);

  const setSearchPage = useCallback(
    (next: number) => setSearchPageState({ query: debouncedQuery, page: next }),
    [debouncedQuery],
  );

  const view = isSearching ? search : catalog;

  return {
    query,
    setQuery,
    searchedQuery: isSearching ? debouncedQuery.trim() : '',
    pokemons: view.pokemons,
    isLoading: view.isLoading,
    error: view.error,
    retry: view.retry,
    currentPage: isSearching ? searchPage : page,
    totalPages: Math.ceil(view.totalCount / PAGE_SIZE),
    setCurrentPage: isSearching ? setSearchPage : setPage,
  };
};
