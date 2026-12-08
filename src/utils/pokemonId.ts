const SPRITES_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
const ARTWORK_BASE_URL = `${SPRITES_BASE_URL}/other/official-artwork`;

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

/** Small (96×96, ~1 KB) sprite, used as a blurred preview while the artwork loads. */
export const getSpriteUrl = (id: number): string => `${SPRITES_BASE_URL}/${id}.png`;
