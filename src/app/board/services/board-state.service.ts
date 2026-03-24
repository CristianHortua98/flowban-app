import { inject, Injectable, signal } from '@angular/core';
import { ColumnBoardService } from './column-board.service';
import { TaskService } from './task.service';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Column } from '../interfaces/column.interface';
import { ColumnForm } from '../interfaces/column-form.interface';
import { TaskCreateForm } from '../interfaces/task-create-form.interface';
import { Task } from '../interfaces/task.interface';
import { TaskMovedForm } from '../interfaces/task-moved-form.interface';

@Injectable({
  providedIn: 'root'
})
export class BoardStateService {

  private columnService = inject(ColumnBoardService);
  private taskService = inject(TaskService);

  idProject = signal<number>(null);

  getColumns(idProject: number): Observable<Column[]>{

    this.idProject.set(idProject);
    return this.columnService.getColumnsProject(idProject);

  }

  addColumn(columnForm: ColumnForm): Observable<Column>{

    return this.columnService.addColumnProject(columnForm);

  }

  deleteColumn(idColumn: number): Observable<Column>{

    return this.columnService.deleteColumn(idColumn);

  }

  createTask(taskCreateForm: TaskCreateForm){

    return this.taskService.createTask(taskCreateForm)

  }

  movedTask(idTask: number, taskMovedForm: TaskMovedForm){
    return this.taskService.movedTask(idTask, taskMovedForm);
  }

}
