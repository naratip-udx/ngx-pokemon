import { Routes } from '@angular/router';

export const pokemonRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/pokemon-list-page/pokemon-list-page').then((m) => m.PokemonListPage),
  },
  {
    path: ':name',
    loadComponent: () =>
      import('./pages/pokemon-detail-page/pokemon-detail-page').then((m) => m.PokemonDetailPage),
  },
];
