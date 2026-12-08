import { useCallback, useEffect, useState } from 'react';
import type { Pokemon } from '../types/pokemon';
import { fetchPokemonPage } from '../utils/pokemonApi';
import { toErrorMessage } from '../utils/pokemonApiError';

export interface LoadError {
  /** Unique for every failed request, so each failure gets its own notification. */
  id: string;
  message: string;
}

interface PokemonListState {
  pokemons: Pokemon[];
  totalCount: number;
  isLoading: boolean;
  error: LoadError | null;
  retry: () => void;
}

interface LoadedResult {
  page: number;
  attempt: number;
  pokemons: Pokemon[];
  totalCount: number;
  error: LoadError | null;
}

let errorSequence = 0;
const nextErrorId = (): string => `pokemon-load-error-${++errorSequence}`;

export const usePokemonList = (page: number): PokemonListState => {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<LoadedResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchPokemonPage(page, controller.signal)
      .then(({ pokemons, totalCount }) =>
        setLoaded({ page, attempt, pokemons, totalCount, error: null }),
      )
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoaded((prev) => ({
          page,
          attempt,
          pokemons: [],
          totalCount: prev?.totalCount ?? 0,
          error: { id: nextErrorId(), message: toErrorMessage(error) },
        }));
      });

    return () => controller.abort();
  }, [page, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  // Loading until the result for the requested page and attempt arrives.
  const current = loaded?.page === page && loaded.attempt === attempt ? loaded : null;

  return {
    pokemons: current?.pokemons ?? [],
    totalCount: loaded?.totalCount ?? 0,
    isLoading: current === null,
    error: current?.error ?? null,
    retry,
  };
};
