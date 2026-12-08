export type PokemonApiErrorKind = 'network' | 'http' | 'invalid-response';

/** An error from PokeAPI with a kind, so the UI can show a specific message. */
export class PokemonApiError extends Error {
  readonly kind: PokemonApiErrorKind;
  readonly status?: number;

  constructor(kind: PokemonApiErrorKind, message: string, status?: number) {
    super(message);
    this.name = 'PokemonApiError';
    this.kind = kind;
    this.status = status;
  }
}

const httpMessage = (status: number): string => {
  if (status === 404) return `PokeAPI could not find this page of Pokémon (HTTP ${status}).`;
  if (status === 429) return `Too many requests to PokeAPI. Please wait a moment (HTTP ${status}).`;
  if (status >= 500) return `PokeAPI server error. Please try again later (HTTP ${status}).`;
  return `PokeAPI rejected the request (HTTP ${status}).`;
};

export const networkError = (): PokemonApiError =>
  new PokemonApiError(
    'network',
    'Network error: could not reach PokeAPI. Check your internet connection.',
  );

export const httpError = (status: number): PokemonApiError =>
  new PokemonApiError('http', httpMessage(status), status);

export const invalidResponseError = (): PokemonApiError =>
  new PokemonApiError('invalid-response', 'PokeAPI returned data in an unexpected format.');

/** Turns any thrown value into the text shown to the user. */
export const toErrorMessage = (error: unknown): string => {
  if (error instanceof PokemonApiError) return error.message;
  if (error instanceof Error) return `Unexpected error: ${error.message}`;
  return 'Unexpected error while loading Pokémon.';
};
