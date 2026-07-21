import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'pokemon',
    loadChildren: () => import('./features/pokemon/pokemon.routes').then((m) => m.pokemonRoutes),
  },
  {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadChildren: () =>
      import('./features/not-found/pages/not-found.routes').then((m) => m.notFoundRoutes),
  },
];
