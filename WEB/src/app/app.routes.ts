import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./features/customer/home/home').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'events',
    loadComponent: () => import('./features/customer/events/events').then(m => m.EventsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'event/:id',
    loadComponent: () => import('./features/customer/event-details/event-details').then(m => m.EventDetailsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/customer/cart/cart').then(m => m.CartComponent),
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    loadComponent: () => import('./features/customer/notifications/notifications').then(m => m.NotificationsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/customer/profile/profile').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'promotions',
    loadComponent: () => import('./features/customer/promotions/promotions').then(m => m.PromotionsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'organizer/dashboard',
    loadComponent: () => import('./features/organizer/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'organizer/bookings',
    loadComponent: () => import('./features/organizer/bookings/bookings').then(m => m.BookingsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'organizer/event/new',
    loadComponent: () => import('./features/organizer/event-form/event-form').then(m => m.EventFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'organizer/event/edit/:id',
    loadComponent: () => import('./features/organizer/event-form/event-form').then(m => m.EventFormComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/auth/login'
  }
];