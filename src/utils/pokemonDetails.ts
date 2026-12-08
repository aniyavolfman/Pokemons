import type { PokemonAbility, PokemonDetails, PokemonDetailsResponse, PokemonStat } from '../types/pokemon';
import { getArtworkUrl } from './pokemonId';

// PokeAPI gives height in decimetres and weight in hectograms.
const DECI = 10;

const isPositiveNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== '';

/** "lightning-rod" -> "lightning rod". Capital letters come from CSS. */
export const formatApiName = (name: string): string => name.replace(/-/g, ' ').trim();

// Stat names that are abbreviations; CSS capitalization would show "Hp".
const STAT_LABELS: Record<string, string> = { hp: 'HP' };

const getImageUrl = (data: PokemonDetailsResponse): string => {
  const artwork = data.sprites?.other?.['official-artwork']?.front_default;
  if (isNonEmptyString(artwork)) return artwork;
  const sprite = data.sprites?.front_default;
  if (isNonEmptyString(sprite)) return sprite;
  return getArtworkUrl(data.id);
};

const toTypes = (data: PokemonDetailsResponse): string[] =>
  data.types
    .map((item) => item?.type?.name)
    .filter(isNonEmptyString)
    .map(formatApiName);

const toAbilities = (data: PokemonDetailsResponse): PokemonAbility[] =>
  data.abilities.flatMap((item) => {
    const name = item?.ability?.name;
    return isNonEmptyString(name) ? [{ name: formatApiName(name), isHidden: item.is_hidden === true }] : [];
  });

const toStats = (data: PokemonDetailsResponse): PokemonStat[] =>
  data.stats.flatMap((item) => {
    const name = item?.stat?.name;
    const value = item?.base_stat;
    return isNonEmptyString(name) && typeof value === 'number' && Number.isFinite(value)
      ? [{ name: STAT_LABELS[name] ?? formatApiName(name), value }]
      : [];
  });

const toMoves = (data: PokemonDetailsResponse): string[] =>
  data.moves
    .map((item) => item?.move?.name)
    .filter(isNonEmptyString)
    .map(formatApiName)
    .sort((a, b) => a.localeCompare(b));

/** Maps the API response to the modal data and leaves out every missing value. */
export const toPokemonDetails = (data: PokemonDetailsResponse): PokemonDetails => {
  const details: PokemonDetails = {
    id: data.id,
    name: formatApiName(data.name),
    imageUrl: getImageUrl(data),
    types: toTypes(data),
    abilities: toAbilities(data),
    stats: toStats(data),
    moves: toMoves(data),
  };

  if (isPositiveNumber(data.height)) details.heightM = data.height / DECI;
  if (isPositiveNumber(data.weight)) details.weightKg = data.weight / DECI;
  if (isPositiveNumber(data.base_experience)) details.baseExperience = data.base_experience;

  return details;
};
