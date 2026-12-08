import { useId } from 'react';
import styles from './PageSelect.module.scss';

interface PageSelectProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/** "Page [N ▾] of M": only the page number is a dropdown, the rest is text. */
export const PageSelect = ({ currentPage, totalPages, onPageChange }: PageSelectProps) => {
  const id = useId();

  return (
    <div className={styles.pageSelect}>
      <label className={styles.pageSelectText} htmlFor={id}>
        Page
      </label>
      <span className={styles.pageSelectField}>
        <select
          id={id}
          className={styles.pageSelectControl}
          value={currentPage}
          onChange={(event) => onPageChange(Number(event.target.value))}
          aria-describedby={`${id}-total`}
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <option key={page} value={page}>
              {page}
            </option>
          ))}
        </select>
      </span>
      <span id={`${id}-total`} className={styles.pageSelectText}>
        of {totalPages}
      </span>
    </div>
  );
};
