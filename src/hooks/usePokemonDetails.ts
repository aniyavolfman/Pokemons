import { useCallback, useEffect, useState } from 'react';
import type { PokemonDetails } from '../types/pokemon';
import { createLoadError, type LoadError } from '../utils/loadError';
import { fetchPokemonDetails } from '../utils/pokemonApi';

interface PokemonDetailsState {
  details: PokemonDetails | null;
  isLoading: boolean;
  error: LoadError | null;
  retry: () => void;
}

interface LoadedResult {
  id: number;
  attempt: number;
  details: PokemonDetails | null;
  error: LoadError | null;
}

/** Loads the details of the Pokémon with `id`; `null` loads nothing. */
export const usePokemonDetails = (id: number | null): PokemonDetailsState => {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<LoadedResult | null>(null);

  // A new id (also reopening the same Pokémon after null) drops the old result,
  // so the modal shows the loader instead of stale data or a stale error.
  const [prevId, setPrevId] = useState(id);
  if (prevId !== id) {
    setPrevId(id);
    setLoaded(null);
  }

  useEffect(() => {
    if (id === null) return;
    const controller = new AbortController();

    fetchPokemonDetails(id, controller.signal)
      .then((details) => setLoaded({ id, attempt, details, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoaded({ id, attempt, details: null, error: createLoadError(error) });
      });

    return () => controller.abort();
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  // Loading until the result for the requested id and attempt arrives.
  const current = id !== null && loaded?.id === id && loaded.attempt === attempt ? loaded : null;

  return {
    details: current?.details ?? null,
    isLoading: id !== null && current === null,
    error: current?.error ?? null,
    retry,
  };
};
