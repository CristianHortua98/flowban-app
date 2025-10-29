import { Routes } from '@angular/router';
import { ProjectFormComponent } from './components/project-form/project-form.component';
import { ProjectLayoutComponent } from './layout/project-layout/project-layout.component';
import { ProjectsPageComponent } from './pages/projects-page/projects-page.component';
import { NotFoundPageComponent } from '../board/pages/not-found-page/not-found-page.component';
import { ProjectOwnerGuard } from './guards/project-owner.guard';

export const projectRoutes: Routes = [
    {
        path: '',
        component: ProjectLayoutComponent,
        children: [
            {
                path: '',
                component: ProjectsPageComponent
            },
            {
                path: ':id',
                component: ProjectFormComponent,
                canMatch: [ProjectOwnerGuard]
            }
        ]
        
    },
    {
        path: '**',
        redirectTo: ''
    }
]

export default projectRoutes;