import type { Pokemon } from '../../../types/pokemon';
import { PokemonItem } from '../PokemonItem/PokemonItem';
import styles from './PokemonList.module.scss';

interface PokemonListProps {
  pokemons: Pokemon[];
}

export const PokemonList = ({ pokemons }: PokemonListProps) => (
  <ul className={styles.list}>
    {pokemons.map((pokemon) => (
      <li key={pokemon.id} className={styles.listItem}>
        <PokemonItem pokemon={pokemon} />
      </li>
    ))}
  </ul>
);
