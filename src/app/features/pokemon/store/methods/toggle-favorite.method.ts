import { Signal } from '@angular/core';
import { PokemonStoreContext } from '../pokemon.store';

type ToggleFavoriteMethod = {
  favorites: Signal<string[]>;
  patch: PokemonStoreContext['patch'];
};

export function createToggleFavoriteMethod({ favorites, patch }: ToggleFavoriteMethod) {
  return (name: string) => {
    const prevList = favorites();

    const newList = prevList.includes(name)
      ? prevList.filter((x: string) => x !== name)
      : [...prevList, name];

    patch({ favorites: newList });
  };
}
