import styles from './Loader.module.scss';

interface LoaderProps {
  label?: string;
}

export const Loader = ({ label = 'Loading…' }: LoaderProps) => (
  <div className={styles.loader} role="status" aria-live="polite">
    <span className={styles.loaderSpinner} aria-hidden="true" />
    <span className={styles.loaderLabel}>{label}</span>
  </div>
);
