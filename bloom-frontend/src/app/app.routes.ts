import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', loadComponent: () => import('./features/calendar/calendar').then(m => m.Calendar) },
  { path: 'workouts', loadComponent: () => import('./features/workouts/workouts').then(m => m.Workouts) },
  { path: 'measurements', loadComponent: () => import('./features/measurements/measurements').then(m => m.Measurements) },
  { path: 'plans', loadComponent: () => import('./features/plans/plans').then(m => m.Plans) },
  { path: '**', loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFound) },
];
