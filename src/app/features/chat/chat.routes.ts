import { Routes } from '@angular/router';

export const CHAT_ROUTES: Routes = [
    {
        path: ':roomId',
        loadComponent: () =>
            import('./chat.component').then(m => m.ChatComponent),
    },
];