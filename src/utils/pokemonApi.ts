import type { Pokemon, PokemonListResponse, PokemonPage } from '../types/pokemon';
import { httpError, invalidResponseError, networkError } from './pokemonApiError';
import { getArtworkUrl, getIdFromUrl } from './pokemonId';

const API_BASE_URL = 'https://pokeapi.co/api/v2';
export const PAGE_SIZE = 20;
// Larger than the total count, so one request returns every Pokémon.
const ALL_POKEMON_LIMIT = 100000;

const isListResponse = (data: unknown): data is PokemonListResponse => {
  if (typeof data !== 'object' || data === null) return false;
  const { count, results } = data as Partial<PokemonListResponse>;
  return typeof count === 'number' && Array.isArray(results);
};

const request = async (url: string, signal?: AbortSignal): Promise<Response> => {
  try {
    return await fetch(url, { signal });
  } catch (error) {
    // Let aborts through unchanged: the caller ignores them.
    if (signal?.aborted) throw error;
    throw networkError();
  }
};

const readJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    throw invalidResponseError();
  }
};

const toPokemons = (data: PokemonListResponse): Pokemon[] => {
  try {
    return data.results.map(({ name, url }) => {
      const id = getIdFromUrl(url);
      return { id, name, imageUrl: getArtworkUrl(id) };
    });
  } catch {
    throw invalidResponseError();
  }
};

/** Loads one page of Pokémon. `page` starts at 1. */
export const fetchPokemonPage = async (page: number, signal?: AbortSignal): Promise<PokemonPage> => {
  const offset = (page - 1) * PAGE_SIZE;
  const response = await request(
    `${API_BASE_URL}/pokemon?limit=${PAGE_SIZE}&offset=${offset}`,
    signal,
  );

  if (!response.ok) throw httpError(response.status);

  const data = await readJson(response);
  if (!isListResponse(data)) throw invalidResponseError();

  return { pokemons: toPokemons(data), totalCount: data.count };
};

/** Loads every Pokémon name in one request, for search by name. */
export const fetchAllPokemons = async (signal?: AbortSignal): Promise<Pokemon[]> => {
  const response = await request(`${API_BASE_URL}/pokemon?limit=${ALL_POKEMON_LIMIT}`, signal);

  if (!response.ok) throw httpError(response.status);

  const data = await readJson(response);
  if (!isListResponse(data)) throw invalidResponseError();

  return toPokemons(data);
};
