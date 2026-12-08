import type { PokemonListResponse, PokemonPage } from '../types/pokemon';
import { httpError, invalidResponseError, networkError } from './pokemonApiError';
import { getArtworkUrl, getIdFromUrl } from './pokemonId';

const API_BASE_URL = 'https://pokeapi.co/api/v2';
export const PAGE_SIZE = 20;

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

  try {
    const pokemons = data.results.map(({ name, url }) => {
      const id = getIdFromUrl(url);
      return { id, name, imageUrl: getArtworkUrl(id) };
    });
    return { pokemons, totalCount: data.count };
  } catch {
    throw invalidResponseError();
  }
};
