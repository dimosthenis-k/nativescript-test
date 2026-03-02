import { Routes } from '@angular/router';
import { HomeComponent } from './../features/home/home.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./../features/home/home.component').then((m) => m.HomeComponent) },
  { path: 'details/:id', loadComponent: () => import('./../features/movie-details/movie-details.component').then((m) => m.MovieDetailsComponent) },
];
