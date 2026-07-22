export interface SearchModel {
  query: string;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    other: {
      dream_world: {
        front_default: string;
      };
      '': {
        front_default: string;
      };
    };
  };
  types: {
    slot: number;
    type: { name: string };
  }[];
  abilities: {
    ability: { name: string };
  }[];
}

export interface PokemonListItem {
  name: string;
  url: string;
  imgUrl: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}
