import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../interfaces/task.interface';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);

  getTasksProject(idProject: number, idColumn: number): Observable <Task[]>{
    return this.http.get<Task[]>(`${baseUrl}/tasks/project/${idProject}/column/${idColumn}`);
  }


}
