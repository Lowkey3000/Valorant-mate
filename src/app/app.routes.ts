import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./features/landing/landing.component').then(m => m.LandingComponent),
    },
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES),
    },
    {
        path: 'discover',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/discover/discover.routes').then(m => m.DISCOVER_ROUTES),
    },
    {
        path: 'matches',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/matches/matches.routes').then(m => m.MATCHES_ROUTES),
    },
    {
        path: 'chat',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/chat/chat.routes').then(m => m.CHAT_ROUTES),
    },
    {
        path: 'profile',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/profile/profile.routes').then(m => m.PROFILE_ROUTES),
    },
    {
    path: 'profile/:id',
    canActivate: [authGuard],
    loadComponent: () =>
        import('./features/public-profile/public-profile.component').then(m => m.PublicProfileComponent),
    },
    {
        path: 'feed',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/feed/feed.component').then(m => m.FeedComponent),
    },
    {
        path: '**',
        redirectTo: '',
    },
];