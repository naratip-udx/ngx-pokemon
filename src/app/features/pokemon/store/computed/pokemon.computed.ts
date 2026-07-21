import { computed } from '@angular/core';

import type { PokemonStoreState } from '../pokemon.store';

export function createPokemonComputed(context: PokemonStoreState) {
  return {
    favoriteCount: computed(() => context.favorites().length),
  };
}
