import { Routes } from '@angular/router';
export const routes:Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
  { path: 'how-it-works', loadComponent: () => import('./pages/how-it-works/how-it-works').then(m => m.HowItWorks) },
  { path: 'drivers', loadComponent: () => import('./pages/drivers/drivers').then(m => m.Drivers) },
  { path: 'mechanics', loadComponent: () => import('./pages/mechanics/mechanics').then(m => m.Mechanics) },
  { path: 'pricing', loadComponent: () => import('./pages/pricing/pricing').then(m => m.Pricing) },
  { path: 'trust-safety', loadComponent: () => import('./pages/trust-safety/trust-safety').then(m => m.TrustSafety) },
  { path: 'about', loadComponent: () => import('./pages/about/about').then(m => m.About) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.Contact) },
  { path: 'download', loadComponent: () => import('./pages/download/download').then(m => m.Download) },
];
