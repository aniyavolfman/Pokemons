import { useEffect, useRef, useState } from 'react';
import { useInView } from '../../../hooks/useInView';
import styles from './PokemonImage.module.scss';

interface PokemonImageProps {
  src: string;
  /** A tiny image shown blurred if `src` takes longer than PREVIEW_DELAY_MS to load. */
  previewSrc: string;
  alt: string;
}

type Status = 'loading' | 'loaded' | 'error';

const IMAGE_SIZE = 475;
const PREVIEW_SIZE = 96;
// Start loading a little before the card scrolls into view.
const PRELOAD_MARGIN = '200px';
// Longer than a typical artwork load on a fast connection (~180–310 ms measured),
// so the blurred preview shows only on slow connections instead of flashing.
const PREVIEW_DELAY_MS = 350;

export const PokemonImage = ({ src, previewSrc, alt }: PokemonImageProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, PRELOAD_MARGIN);
  const [status, setStatus] = useState<Status>('loading');
  const [isPreviewDue, setIsPreviewDue] = useState(false);
  const [hasPreviewError, setHasPreviewError] = useState(false);
  const isLoaded = status === 'loaded';

  useEffect(() => {
    if (!isInView || status !== 'loading') return;
    const timer = window.setTimeout(() => setIsPreviewDue(true), PREVIEW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [isInView, status]);

  return (
    <div ref={wrapperRef} className={styles.imageWrapper}>
      {status === 'error' && (
        <div className={styles.imagePlaceholder} role="img" aria-label={`${alt}: no image`}>
          <span className={styles.imagePlaceholderIcon} aria-hidden="true" />
          <span className={styles.imagePlaceholderText}>No image</span>
        </div>
      )}
      {status !== 'error' && isInView && (
        <>
          {isPreviewDue && !hasPreviewError && (
            <img
              className={`${styles.imagePreview} ${isLoaded ? styles.imagePreviewHidden : ''}`}
              src={previewSrc}
              alt=""
              aria-hidden="true"
              width={PREVIEW_SIZE}
              height={PREVIEW_SIZE}
              decoding="async"
              onError={() => setHasPreviewError(true)}
            />
          )}
          <img
            className={`${styles.image} ${isLoaded ? styles.imageLoaded : ''}`}
            src={src}
            alt={alt}
            width={IMAGE_SIZE}
            height={IMAGE_SIZE}
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
          />
        </>
      )}
    </div>
  );
};
