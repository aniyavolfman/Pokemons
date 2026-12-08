import type { Pokemon } from '../../../types/pokemon';
import { getSpriteUrl } from '../../../utils/pokemonId';
import { PokemonImage } from '../PokemonImage/PokemonImage';
import styles from './PokemonItem.module.scss';

interface PokemonItemProps {
  pokemon: Pokemon;
}

export const PokemonItem = ({ pokemon }: PokemonItemProps) => (
  <article className={styles.card}>
    <PokemonImage src={pokemon.imageUrl} previewSrc={getSpriteUrl(pokemon.id)} alt={pokemon.name} />
    <h2 className={styles.cardName}>{pokemon.name}</h2>
  </article>
);
