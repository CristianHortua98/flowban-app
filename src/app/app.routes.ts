import { Routes } from '@angular/router';
import { NotAuthenticatedGuard } from './auth/guards/not-authenticated.guard';
import { AuthenticatedGuard } from './auth/guards/authenticated.guard';

export const routes: Routes = [

    {
        path: 'auth',
        loadChildren: () => import('./auth/auth.routes'),
        canMatch: [NotAuthenticatedGuard]
    },
    {
        path: 'users',
        loadChildren: () => import('./user/user.routes'),
        canMatch: [AuthenticatedGuard]
    },
    {
        path: 'projects',
        loadChildren: () => import('./project/project.routes'),
        canMatch: [AuthenticatedGuard]
    },
    {
        path: '',
        loadChildren: () => import('./board/board.routes'),
        canMatch: [AuthenticatedGuard]
    }

];
