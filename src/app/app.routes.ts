import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/client-shell/client-shell').then((m) => m.ClientShell),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/client/home/home').then((m) => m.Home),
        title: 'Vireo Estâncias — hotéis e roteiros fora do óbvio',
      },
      {
        path: 'lugares/:slug',
        loadComponent: () =>
          import('./features/client/place-detail/place-detail').then((m) => m.PlaceDetail),
        title: 'Vireo Estâncias — detalhes',
      },
    ],
  },
  {
    path: 'erp',
    loadComponent: () => import('./layout/erp-shell/erp-shell').then((m) => m.ErpShell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/erp/dashboard/dashboard').then((m) => m.Dashboard),
        title: 'ERP — Painel geral',
      },
      {
        path: 'setores/:slug',
        loadComponent: () => import('./features/erp/sector/sector-page').then((m) => m.SectorPage),
        title: 'ERP — Setor',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
