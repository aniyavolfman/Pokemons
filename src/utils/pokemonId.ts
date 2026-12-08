const ARTWORK_BASE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

/** Extracts the numeric id from a PokeAPI resource URL, e.g. ".../pokemon/25/" -> 25. */
export const getIdFromUrl = (url: string): number => {
  const segment = url.split('/').filter(Boolean).pop();
  const id = Number(segment);

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(`Cannot read Pokémon id from URL: ${url}`);
  }

  return id;
};

export const getArtworkUrl = (id: number): string => `${ARTWORK_BASE_URL}/${id}.png`;
