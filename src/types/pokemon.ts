export interface NamedApiResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
}

export interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
}

export interface PokemonPage {
  pokemons: Pokemon[];
  totalCount: number;
}

/** The part of the `/pokemon/{id}` response the details modal reads. */
export interface PokemonDetailsResponse {
  id: number;
  name: string;
  height: number | null;
  weight: number | null;
  base_experience: number | null;
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: { front_default: string | null };
    };
  } | null;
  types: { slot: number; type: NamedApiResource }[];
  abilities: { is_hidden: boolean; slot: number; ability: NamedApiResource | null }[];
  stats: { base_stat: number; stat: NamedApiResource }[];
  moves: { move: NamedApiResource }[];
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

export interface PokemonStat {
  name: string;
  value: number;
}

/** Details shown in the modal. Optional fields are left out when the API has no value. */
export interface PokemonDetails {
  id: number;
  name: string;
  imageUrl: string;
  heightM?: number;
  weightKg?: number;
  baseExperience?: number;
  types: string[];
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  moves: string[];
}
