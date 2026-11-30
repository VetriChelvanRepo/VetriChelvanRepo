import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'collection', loadComponent: () => import('./pages/collection/collection').then((m) => m.Collection) },
  { path: 'process', loadComponent: () => import('./pages/process/process').then((m) => m.Process) },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery) },
  { path: 'faq', loadComponent: () => import('./pages/faq/faq').then((m) => m.Faq) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
