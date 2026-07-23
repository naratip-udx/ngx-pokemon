import { computed } from '@angular/core';

import type { PokemonStoreState } from '../pokemon.store';

export function createPokemonComputed(store: PokemonStoreState) {
  return {
    favoriteCount: computed(() => store.favorites().length),
  };
}
