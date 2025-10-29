import { Routes } from '@angular/router';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { NotFoundPageComponent } from '../board/pages/not-found-page/not-found-page.component';
import { UserPageComponent } from './pages/user-page/user-page.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';

export const userRoutes: Routes = [

    {
        path: '',
        component: UserLayoutComponent,
        children: [
            {
                path: '',
                component: UserPageComponent
            },
            {
                path: 'profile/:id',
                component: UserProfileComponent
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

export default userRoutes;