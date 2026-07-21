import { tapResponse } from '@ngrx/operators';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

import { pipe, switchMap, tap } from 'rxjs';

import { PokemonApi } from '../../services/pokemon-api';
import { PokemonStoreContext } from '../pokemon.store';

type LoadDetailMethod = {
  service: PokemonApi;
  patch: PokemonStoreContext['patch'];
};

export function createLoadDetailMethod({ service, patch }: LoadDetailMethod) {
  return rxMethod<string>(
    pipe(
      tap(() => {
        patch({ loading: true });
      }),

      switchMap((name) =>
        service.getPokemon(name).pipe(
          tapResponse({
            next: (pokemon) => {
              patch({
                loading: false,
                selectedPokemon: pokemon,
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
