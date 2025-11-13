import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'principal',
    loadComponent: () => import('./pages/principal/principal.page').then( m => m.PrincipalPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'recover',
    loadComponent: () => import('./pages/recover/recover.page').then( m => m.RecoverPage)
  },
  {
    path: 'tutorials',
    loadComponent: () => import('./pages/tutorials/tutorials.page').then( m => m.TutorialsPage)
  },
  {
    path: 'assets',
    loadComponent: () => import('./pages/assets/assets.page').then( m => m.AssetsPage)
  },
  {
    path: 'projects',
    loadComponent: () => import('./pages/projects/projects.page').then( m => m.ProjectsPage)
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/events.page').then( m => m.EventsPage)
  },
  {
    path: 'share',
    loadComponent: () => import('./pages/share/share.page').then( m => m.SharePage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then( m => m.SettingsPage)
  },
  {
    path: 'ejemplo',
    loadComponent: () => import('./pages/ejemplo/ejemplo.page').then( m => m.EjemploPage)
  },
];
