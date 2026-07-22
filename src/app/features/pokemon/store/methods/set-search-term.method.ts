import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tap } from 'rxjs/operators';
import { PokemonStoreContext } from '../pokemon.store';

type SetSearchTermMethod = {
  patch: PokemonStoreContext['patch'];
};

export function createSetSearchTermMethod({ patch }: SetSearchTermMethod) {
  return rxMethod<string>(
    tap((term) => {
      patch({ searchTerm: term });
    }),
  );
}
