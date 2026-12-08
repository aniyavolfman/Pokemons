import type { Pokemon } from '../types/pokemon';

/** Turns user input into PokeAPI name form: lower case, inner spaces as "-". */
export const normalizeQuery = (query: string): string =>
  query.trim().toLowerCase().replace(/\s+/g, '-');

/** Keeps Pokémon whose name contains the query (case-insensitive). */
export const filterPokemonsByName = (pokemons: Pokemon[], query: string): Pokemon[] => {
  const needle = normalizeQuery(query);
  if (!needle) return pokemons;
  return pokemons.filter(({ name }) => name.toLowerCase().includes(needle));
};
