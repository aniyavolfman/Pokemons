import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { ErrorState } from '../../components/ui/ErrorState/ErrorState';
import { Loader } from '../../components/ui/Loader/Loader';
import { Pagination } from '../../components/ui/Pagination/Pagination';
import { PokemonList } from '../../components/pokemon/PokemonList/PokemonList';
import { usePageParam } from '../../hooks/usePageParam';
import { usePokemonList } from '../../hooks/usePokemonList';
import { PAGE_SIZE } from '../../utils/pokemonApi';
import styles from './CatalogPage.module.scss';

const TITLE_ID = 'catalog-title';

export const CatalogPage = () => {
  const [page, setPage] = usePageParam();
  const { pokemons, totalCount, isLoading, error, retry } = usePokemonList(page);
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  useEffect(() => {
    if (error) toast.error(error.message, { toastId: error.id });
  }, [error]);

  // A page number past the end (e.g. typed into the URL) goes to the last page.
  useEffect(() => {
    if (totalPages > 0 && page > totalPages) setPage(totalPages, true);
  }, [page, totalPages, setPage]);

  const handlePageChange = (next: number) => {
    setPage(next);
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
        {isLoading && <Loader label="Loading Pokémon…" />}
        {!isLoading && error && (
          <ErrorState message="We couldn't load the Pokémon. Please try again." onRetry={retry} />
        )}
        {!isLoading && !error && <PokemonList pokemons={pokemons} />}
        {totalPages > 1 && (
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
        )}
      </section>
    </main>
  );
};
