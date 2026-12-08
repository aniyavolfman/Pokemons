import { getPaginationRange } from '../../../utils/getPaginationRange';
import { PageSelect } from '../PageSelect/PageSelect';
import styles from './Pagination.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const items = getPaginationRange(currentPage, totalPages);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.paginationArrow}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={isFirst}
      >
        ← Prev
      </button>

      <div className={styles.paginationSelect}>
        <PageSelect currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
      </div>

      <ul className={styles.paginationPages}>
        {items.map((item) =>
          item === currentPage ? (
            <li key={item}>
              <span className={styles.paginationPageActive} aria-current="page" aria-label={`Page ${item}`}>
                {item}
              </span>
            </li>
          ) : typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                className={styles.paginationPage}
                onClick={() => onPageChange(item)}
                aria-label={`Page ${item}`}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className={styles.paginationEllipsis} aria-hidden="true">
              …
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className={styles.paginationArrow}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLast}
      >
        Next →
      </button>
    </nav>
  );
};
