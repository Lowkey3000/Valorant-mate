import { Routes } from '@angular/router';

export const MATCHES_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./matches.component').then(m => m.MatchesComponent),
    },
];