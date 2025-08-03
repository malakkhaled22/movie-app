import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/components/home';
import { DetailsComponent } from './features/details/components/details';
import { WatchlistComponent } from './features/watchlist/components/watchlist';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'details/:id', component: DetailsComponent },
  { path: 'watchlist', component: WatchlistComponent },
  {
  path: 'details/:id',
  loadComponent: () => import('./features/details/components/details').then(m => m.DetailsComponent)
  },
  { path: '**', redirectTo: '' }, // fallback to home
];
