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
    
    if(isAuthenticated){

        const idProject = Number(segment[0]?.path);

        try {
            
            const project = await firstValueFrom(projectService.getProjectId(idProject));
            
            if (!project) {
                router.navigateByUrl('/projects');
                return false;
            }

            if(project.owner.id !== authService.user().id){
                router.navigateByUrl('/projects');
                return false;
            }

            return true;

        }catch(error){

            router.navigateByUrl('/projects');
            return false;
            
        }

    }else{

        router.navigateByUrl('/auth/login');
        return false;
    }

    return true;

}