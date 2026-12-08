import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Pokemon } from '../types/pokemon';
import { filterPokemonsByName, normalizeQuery } from '../utils/filterPokemonsByName';
import { createLoadError, type LoadError } from '../utils/loadError';
import { fetchAllPokemons, PAGE_SIZE } from '../utils/pokemonApi';

interface PokemonSearchState {
  pokemons: Pokemon[];
  totalCount: number;
  isLoading: boolean;
  error: LoadError | null;
  retry: () => void;
}

interface LoadedResult {
  attempt: number;
  pokemons: Pokemon[];
  error: LoadError | null;
}

/**
 * Searches Pokémon by name (partial match) and returns one page of matches.
 * The full name list is loaded once, on the first non-empty query.
 */
export const usePokemonSearch = (query: string, page: number): PokemonSearchState => {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<LoadedResult | null>(null);
  const isEnabled = normalizeQuery(query) !== '';
  const loadedAttempt = loaded?.attempt;

  // After a failed load, clearing the field and typing again starts a new attempt,
  // like Retry. Typing without clearing does not, so one failure gives one notification.
  const [wasEnabled, setWasEnabled] = useState(isEnabled);
  if (wasEnabled !== isEnabled) {
    setWasEnabled(isEnabled);
    if (!isEnabled && loaded?.error) setAttempt((value) => value + 1);
  }

  useEffect(() => {
    // Load only on demand, and only once per attempt (Retry or clear-and-retype starts a new one).
    if (!isEnabled || loadedAttempt === attempt) return;
    const controller = new AbortController();

    fetchAllPokemons(controller.signal)
      .then((pokemons) => setLoaded({ attempt, pokemons, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoaded({ attempt, pokemons: [], error: createLoadError(error) });
      });

    return () => controller.abort();
  }, [isEnabled, attempt, loadedAttempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  const current = loaded?.attempt === attempt ? loaded : null;
  const matches = useMemo(
    () => (current && isEnabled ? filterPokemonsByName(current.pokemons, query) : []),
    [current, isEnabled, query],
  );
  const offset = (page - 1) * PAGE_SIZE;

  return {
    pokemons: matches.slice(offset, offset + PAGE_SIZE),
    totalCount: matches.length,
    isLoading: isEnabled && current === null,
    error: current?.error ?? null,
    retry,
  };
};
