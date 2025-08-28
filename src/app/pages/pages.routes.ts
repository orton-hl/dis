import { Routes } from '@angular/router';

export default [
        {
            path: 'client',
            children: [
                {  path: '', loadChildren: () => import('./client/client-routes') },
            ]
        },
        {
            path: 'internal',
            children: [
                {  path: '', loadChildren: () => import('./internal/internal-routes') }
            ]
        },
        { path: '**', redirectTo: '/client' }

] as Routes;
