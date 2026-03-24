import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../interfaces/task.interface';
import { TaskCreateForm } from '../interfaces/task-create-form.interface';
import { TaskMovedForm } from '../interfaces/task-moved-form.interface';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);

  getTasksProject(idProject: number, idColumn: number): Observable <Task[]>{
    return this.http.get<Task[]>(`${baseUrl}/tasks/project/${idProject}/column/${idColumn}`);
  }

  createTask(taskCreateForm: TaskCreateForm): Observable<Task>{
    return this.http.post<Task>(`${baseUrl}/tasks`, taskCreateForm);
  }

  movedTask(idTask: number, taskMovedForm: TaskMovedForm): Observable<Task>{
    return this.http.patch<Task>(`${baseUrl}/tasks/movedtask/${idTask}`, taskMovedForm);
  }


}
