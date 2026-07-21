import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Pokemon } from '../pokemon.models';
import { PokemonApi } from '../services/pokemon-api';

@Injectable({
  providedIn: 'root',
})
export class PokemonStore {
  private pokemonApi = inject(PokemonApi);

  loading = signal(false);
  pokemonList = signal<Pokemon[]>([]);
  selectedPokemon = signal<Pokemon | null>(null);
  favorites = signal<string[]>([]);

  constructor() {
    effect(() => {
      localStorage.setItem('favorites', JSON.stringify(this.favorites()));
    });
  }

  loadPokemon() {
    this.loading.set(true);

    this.pokemonApi.getPokemonList().subscribe((res) => {
      this.pokemonList.set(res);

      this.loading.set(false);
    });
  }

  loadDetail(name: string) {
    this.loading.set(true);

    this.pokemonApi.getPokemon(name).subscribe((res) => {
      this.selectedPokemon.set(res);

      this.loading.set(false);
    });
  }

  toggleFavorite(name: string) {
    this.favorites.update((list) => {
      if (list.includes(name)) {
        return list.filter((x) => x !== name);
      }

      return [...list, name];
    });
  }

  favoriteCount = computed(() => {
    return this.favorites().length;
  });
}
