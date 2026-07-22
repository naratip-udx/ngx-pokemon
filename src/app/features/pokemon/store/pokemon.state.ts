import { Pokemon, PokemonListItem } from '../pokemon.models';

export interface PokemonState {
  loading: boolean;
  pokemonList: PokemonListItem[];
  selectedPokemon: Pokemon | null;
  favorites: string[];
  searchTerm: string;
}

export const initialState: PokemonState = {
  loading: false,
  pokemonList: [],
  selectedPokemon: null,
  favorites: [],
  searchTerm: '',
};
