import type { Pokemon } from '../../../types/pokemon';
import { getSpriteUrl } from '../../../utils/pokemonId';
import { PokemonImage } from '../PokemonImage/PokemonImage';
import styles from './PokemonItem.module.scss';

interface PokemonItemProps {
  pokemon: Pokemon;
  onSelect: (pokemon: Pokemon) => void;
}

// The name button stretches over the whole card (see `.cardButton::after`),
// so a click anywhere on the card selects it.
export const PokemonItem = ({ pokemon, onSelect }: PokemonItemProps) => (
  <article className={styles.card}>
    <PokemonImage src={pokemon.imageUrl} previewSrc={getSpriteUrl(pokemon.id)} alt={pokemon.name} />
    <h2 className={styles.cardName}>
      <button type="button" className={styles.cardButton} onClick={() => onSelect(pokemon)}>
        {pokemon.name}
      </button>
    </h2>
  </article>
);
