import styles from './ErrorState.module.scss';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  retryLabel?: string;
}

export const ErrorState = ({ message, onRetry, retryLabel = 'Retry' }: ErrorStateProps) => (
  <div className={styles.errorState}>
    <p className={styles.errorStateMessage}>{message}</p>
    <button type="button" className={styles.errorStateButton} onClick={onRetry}>
      {retryLabel}
    </button>
  </div>
);
