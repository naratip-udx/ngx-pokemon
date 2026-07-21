import { tapResponse } from '@ngrx/operators';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

import { pipe, switchMap, tap } from 'rxjs';
import { PokemonApi } from '../../services/pokemon-api';
import { PokemonStoreContext } from '../pokemon.store';

type LoadPokemonMethod = {
  service: PokemonApi;
  patch: PokemonStoreContext['patch'];
};

export function createLoadPokemonMethod({ service, patch }: LoadPokemonMethod) {
  return rxMethod<void>(
    pipe(
      tap(() => {
        patch({ loading: true });
      }),

      switchMap(() =>
        service.getPokemonList().pipe(
          tapResponse({
            next: (results) => {
              patch({
                loading: false,
                pokemonList: results,
              });
            },

            error: (error) => {
              console.error(error);
              patch({ loading: false });
            },
          }),
        ),
      ),
    ),
  );
}
