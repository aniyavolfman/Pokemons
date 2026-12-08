import { useScrolledPast } from '../../../hooks/useScrolledPast';
import { scrollToTop } from '../../../utils/scrollToTop';
import styles from './ScrollTopButton.module.scss';

interface ScrollTopButtonProps {
  /** Show the button after the page is scrolled this many pixels. */
  showAfter?: number;
}

export const ScrollTopButton = ({ showAfter = 300 }: ScrollTopButtonProps) => {
  const isVisible = useScrolledPast(showAfter);

  if (!isVisible) return null;

  return (
    <button type="button" className={styles.scrollTopButton} onClick={scrollToTop}>
      <span className={styles.scrollTopIcon} aria-hidden="true">
        ↑
      </span>
      Up
    </button>
  );
};
