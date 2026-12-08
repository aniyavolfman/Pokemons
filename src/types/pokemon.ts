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
