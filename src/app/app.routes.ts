import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'landing',
    loadComponent: () => import('./atomic/pages/landing/landing').then(m => m.LandingComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./atomic/pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./atomic/pages/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./atomic/pages/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'user/dashboard',
    loadComponent: () => import('./atomic/pages/user-dashboard/user-dashboard').then(m => m.UserDashboardComponent)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./atomic/pages/profile/profile').then(m => m.ProfileComponent)
  },
  {
    path: 'spaces/:id',
    loadComponent: () => import('./atomic/pages/space-detail/space-detail').then(m => m.SpaceDetailComponent)
  },
  {
    path: 'payment-history',
    loadComponent: () =>
      import('./atomic/pages/payment-history/payment-history').then(m => m.PaymentHistoryComponent)
  },
  {
    path: 'reservas/historial',
    loadComponent: () =>
      import('./atomic/pages/history/history').then(m => m.ReservationHistoryComponent)
  },
  {
    path: 'admin/espacios/nuevo',
    loadComponent: () =>
      import('./atomic/pages/space-form/space-form').then(m => m.SpaceFormComponent)
  },
  { path: '', redirectTo: 'landing', pathMatch: 'full' },
  { path: '**', redirectTo: 'landing', pathMatch: 'full' }
];
