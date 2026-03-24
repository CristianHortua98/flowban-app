import { inject } from "@angular/core";
import { CanMatchFn, Router } from "@angular/router";
import { AuthService } from "../../auth/services/auth.service";
import { firstValueFrom } from "rxjs";
import { ProjectService } from "../services/project.service";

export const ProjectOwnerGuard: CanMatchFn = async (route, segment) => {

    const authService = inject(AuthService);
    const router = inject(Router);
    const projectService = inject(ProjectService);
    const isAuthenticated = await firstValueFrom(authService.checkStatus());

    if(!isAuthenticated){
        router.navigateByUrl('/auth/login');
        return false;
    }

    const idProject = segment[0]?.path;

    if (idProject === 'new') {
        return true;
    }

    const projectId = Number(idProject);
    if (isNaN(projectId)) {
        router.navigateByUrl('/projects');
        return false;
    }

    try{

        const project = await firstValueFrom(projectService.getProjectId(projectId));
        
        if (!project || project.owner.id !== authService.user().id) {
            router.navigateByUrl('/projects');
            return false;
        }

        return true;

    } catch (error) {
        console.error('Error al verificar el proyecto:', error);
        router.navigateByUrl('/projects');
        return false;
    }


}