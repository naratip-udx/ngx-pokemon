import { effect, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { StoreSignals } from '@shared/store/store.type';
import { PokemonApi } from '../services/pokemon-api';
import { createPokemonComputed } from './computed';
import {
  createLoadDetailMethod,
  createLoadPokemonMethod,
  createToggleFavoriteMethod,
} from './methods';
import { createSetSearchTermMethod } from './methods/set-search-term.method';
import { initialState, PokemonState } from './pokemon.state';

export type PokemonStoreState = StoreSignals<PokemonState>;

export type PokemonStoreContext = PokemonStoreState & {
  patch(state: Partial<PokemonState>): void;
};

export const PokemonStore = signalStore(
  { providedIn: 'root' },

  withState(initialState),

  withHooks({
    onInit: (store) => {
      effect(() => {
        localStorage.setItem('favorites', JSON.stringify(store.favorites()));
      });
    },
  }),

  withComputed((store) => createPokemonComputed(store)),

  withMethods((store) => {
    const service = inject(PokemonApi);

    const ctx: PokemonStoreContext = {
      ...store,
      patch: (state: Partial<PokemonState>) => patchState(store, state),
    };

    return {
      loadPokemon: createLoadPokemonMethod({ service, patch: ctx.patch }),

      loadDetail: createLoadDetailMethod({ service, patch: ctx.patch }),

      toggleFavorite: createToggleFavoriteMethod({ favorites: store.favorites, patch: ctx.patch }),

      setSearchTerm: createSetSearchTermMethod({ patch: ctx.patch }),
    };
  }),
);
