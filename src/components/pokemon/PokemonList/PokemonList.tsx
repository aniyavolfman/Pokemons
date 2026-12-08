import type { Pokemon } from '../../../types/pokemon';
import { PokemonItem } from '../PokemonItem/PokemonItem';
import styles from './PokemonList.module.scss';

interface PokemonListProps {
  pokemons: Pokemon[];
  onSelect: (pokemon: Pokemon) => void;
}

export const PokemonList = ({ pokemons, onSelect }: PokemonListProps) => (
  <ul className={styles.list}>
    {pokemons.map((pokemon) => (
      <li key={pokemon.id} className={styles.listItem}>
        <PokemonItem pokemon={pokemon} onSelect={onSelect} />
      </li>
    ))}
  </ul>
);
