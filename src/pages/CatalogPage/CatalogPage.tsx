import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState/ErrorState';
import { Loader } from '../../components/ui/Loader/Loader';
import { Pagination } from '../../components/ui/Pagination/Pagination';
import { SearchInput } from '../../components/ui/SearchInput/SearchInput';
import { PokemonList } from '../../components/pokemon/PokemonList/PokemonList';
import { useCatalogView } from '../../hooks/useCatalogView';
import styles from './CatalogPage.module.scss';

const TITLE_ID = 'catalog-title';

export const CatalogPage = () => {
  const {
    query,
    setQuery,
    searchedQuery,
    pokemons,
    isLoading,
    error,
    retry,
    currentPage,
    totalPages,
    setCurrentPage,
  } = useCatalogView();
  const isEmpty = !isLoading && !error && pokemons.length === 0 && searchedQuery !== '';

  useEffect(() => {
    if (error) toast.error(error.message, { toastId: error.id });
  }, [error]);

  const handlePageChange = (next: number) => {
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className={styles.page}>
      <section className={styles.pageSection} aria-labelledby={TITLE_ID}>
        <header className={styles.pageHeader}>
          <h1 id={TITLE_ID} className={styles.pageTitle}>
            Pokémon Catalog
          </h1>
          <p className={styles.pageSubtitle}>
            Start your collection! Flip through the pages and meet every Pokémon out there.
          </p>
        </header>
        <SearchInput
          value={query}
          onChange={setQuery}
          label="Search Pokémon by name"
          placeholder="Search by name…"
        />
        {isLoading && <Loader label={searchedQuery ? 'Searching Pokémon…' : 'Loading Pokémon…'} />}
        {!isLoading && error && (
          <ErrorState message="We couldn't load the Pokémon. Please try again." onRetry={retry} />
        )}
        {isEmpty && <EmptyState message={`No Pokémon found for "${searchedQuery}".`} />}
        {!isLoading && !error && !isEmpty && <PokemonList pokemons={pokemons} />}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </section>
    </main>
  );
};
