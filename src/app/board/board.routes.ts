import { Routes } from '@angular/router';
import { BoardLayaoutComponent } from './layouts/board-layaout/board-layaout.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';
import { BoardPageComponent } from './pages/board-page/board-page.component';

export const boardRoutes: Routes = [

    {
        path: '',
        component: BoardLayaoutComponent,
        children: [
            {
                path: '',
                component: HomePageComponent
            },
            {
                path: 'board/:id',
                component: BoardPageComponent
            },
            {
                path: '**',
                component: NotFoundPageComponent
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }

]

export default boardRoutes;