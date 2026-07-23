import { signal } from '@angular/core';
import { describe, expect, it } from 'vitest';

import type { PokemonStoreState } from '../pokemon.store';
import { createPokemonComputed } from './pokemon.computed';

describe('createPokemonComputed', () => {
  it('should return 0 when favorites is empty', () => {
    const store = {
      favorites: signal<string[]>([]),
    } as unknown as PokemonStoreState;

    const computedState = createPokemonComputed(store);

    expect(computedState.favoriteCount()).toBe(0);
  });

  it('should return favorites length', () => {
    const store = {
      favorites: signal<string[]>(['pikachu', 'bulbasaur', 'charmander']),
    } as unknown as PokemonStoreState;

    const computedState = createPokemonComputed(store);

    expect(computedState.favoriteCount()).toBe(3);
  });

  it('should update when favorites signal changes', () => {
    const favorites = signal<string[]>(['pikachu']);
    const store = { favorites } as unknown as PokemonStoreState;

    const computedState = createPokemonComputed(store);

    expect(computedState.favoriteCount()).toBe(1);

    favorites.set(['pikachu', 'eevee']);
    expect(computedState.favoriteCount()).toBe(2);

    favorites.set([]);
    expect(computedState.favoriteCount()).toBe(0);
  });
});
