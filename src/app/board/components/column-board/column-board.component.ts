import { ChangeDetectionStrategy, Component, inject, input, OnInit, output, signal } from '@angular/core';
import { Column } from '../../interfaces/column.interface';
import Swal from 'sweetalert2';
import { ColumnBoardService } from '../../services/column-board.service';
import { NotificationService } from '../../../shared/services/notification.service';
import { Router } from '@angular/router';
import { CdkDrag } from '@angular/cdk/drag-drop';
import { Task } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'board-column',
  imports: [CdkDrag],
  templateUrl: './column-board.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColumnBoardComponent implements OnInit{
  
  columnBoardService = inject(ColumnBoardService);
  notificationService = inject(NotificationService);
  taskService = inject(TaskService);
  router = inject(Router);
  
  tasks = signal<Task[]>(null);
  
  column = input.required<Column>();
  deleteColumn = output<Column>();
  
  
  ngOnInit(): void {
    this.loadTask();
  }

  loadTask(){
    console.log(this.column())
    this.taskService.getTasksProject(this.column().project.id, this.column().id).subscribe({
      next: (resp) => {
        this.tasks.set(resp);
      }
    })

  }

  onDeleteColumn(column: Column){

    Swal.fire({
      title: `Be sure to delete the column: ${column.title}?`,
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed){
        this.deleteColumn.emit(column);
      }
    });
    
  }

}
