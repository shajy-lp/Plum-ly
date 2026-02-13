import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('../app/features/auth/auth-routing-module').then(m => m.AUTH_ROUTES),
  },
{
  path: 'profile',
  canActivate: [authGuard],
  loadComponent: () =>
    import('../app/features/profile/profile').then(m => m.ProfileComponent),
},
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
];