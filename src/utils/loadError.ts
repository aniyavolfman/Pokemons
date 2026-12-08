import { toErrorMessage } from './pokemonApiError';

export interface LoadError {
  /** Unique for every failed request, so each failure gets its own notification. */
  id: string;
  message: string;
}

let errorSequence = 0;

export const createLoadError = (error: unknown): LoadError => ({
  id: `pokemon-load-error-${++errorSequence}`,
  message: toErrorMessage(error),
});
