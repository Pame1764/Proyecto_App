import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'proyectos',
        pathMatch: 'full'
    },
    {
        path: 'proyectos',
        loadComponent: () => import('./pages/proyectos/proyectos').then(p=>p.ProyectosComponent)
    },
    {
        path: '**',
        redirectTo: 'proyectos'
    }
];
