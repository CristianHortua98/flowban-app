import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Pagination } from './../../shared/interfaces/pagination.interface';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';
import { Project, ProjectsResponse } from '../interfaces/project.interface';
import { ProjectForm } from '../interfaces/project-form.interface';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private http = inject(HttpClient);

  getProjectsUser(idUser: number, pagination:Pagination): Observable<ProjectsResponse>{

    const { limit = 6, offset = 0 } = pagination;

    return this.http.get<ProjectsResponse>(`${baseUrl}/projects/owner/${idUser}`, {
      params: {
        limit: limit,
        offset: offset
      }
    })
      .pipe(
        // tap(resp => console.log(resp))
      )

  }

  getProjectId(idProject: number): Observable<Project>{

    return this.http.get<Project>(`${baseUrl}/projects/${idProject}`);

  }

  createProject(projectForm: ProjectForm): Observable<Project>{

    return this.http.post<Project>(`${baseUrl}/projects`, projectForm);

  }

  updateProject(idProject: number, projectForm: ProjectForm){

    return this.http.patch(`${baseUrl}/projects/${idProject}`, projectForm);

  }

}
