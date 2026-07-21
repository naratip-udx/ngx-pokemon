import { Routes } from '@angular/router';
import { NotFoundPage } from './not-found-page/not-found-page';

export const notFoundRoutes: Routes = [
  {
    path: '',
    title: 'Page Not Found',
    component: NotFoundPage,
  },
];
