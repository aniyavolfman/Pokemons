import { useState } from 'react';
import type { Pokemon } from '../../../types/pokemon';
import styles from './PokemonItem.module.scss';

interface PokemonItemProps {
  pokemon: Pokemon;
}

const IMAGE_SIZE = 475;

export const PokemonItem = ({ pokemon }: PokemonItemProps) => {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.cardImageWrapper}>
        {hasImageError ? (
          <div className={styles.cardImagePlaceholder} role="img" aria-label={`${pokemon.name}: no image`}>
            <span className={styles.cardPlaceholderIcon} aria-hidden="true" />
            <span className={styles.cardPlaceholderText}>No image</span>
          </div>
        ) : (
          <img
            className={styles.cardImage}
            src={pokemon.imageUrl}
            alt={pokemon.name}
            width={IMAGE_SIZE}
            height={IMAGE_SIZE}
            loading="lazy"
            decoding="async"
            onError={() => setHasImageError(true)}
          />
        )}
      </div>
      <h2 className={styles.cardName}>{pokemon.name}</h2>
    </article>
  );
};
