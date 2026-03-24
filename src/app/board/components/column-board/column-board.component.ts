import { ChangeDetectionStrategy, Component, inject, input, OnInit, output, signal } from '@angular/core';
import { Column } from '../../interfaces/column.interface';
import Swal from 'sweetalert2';
import { ColumnBoardService } from '../../services/column-board.service';
import { NotificationService } from '../../../shared/services/notification.service';
import { Router } from '@angular/router';
import { CdkDrag, CdkDragDrop, CdkDragPreview, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Task } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task.service';
import { TaskFormComponent } from "../task-form.component/task-form.component";
import { TaskCreateForm } from '../../interfaces/task-create-form.interface';
import { JsonPipe } from '@angular/common';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { TaskItemComponent } from "../task-item.component/task-item.component";
import { TaskMovedForm } from '../../interfaces/task-moved-form.interface';

@Component({
  selector: 'board-column',
  imports: [TaskFormComponent, TaskItemComponent, CdkDropList, CdkDropListGroup, CdkDrag],
  templateUrl: './column-board.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColumnBoardComponent{
  
  column = input.required<Column>();
  deleteColumn = output<Column>();
  movedTask = output<TaskMovedForm>();
  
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

  drop(event: CdkDragDrop<Task[]>){

    const dataTask: Task = event.item.data;
    const idTask = dataTask.id;

    const previousColumnId = event.previousContainer.id;
    const currentColumndId = event.container.id;

    const { previousIndex, currentIndex, container, previousContainer } = event;

    if(container === previousContainer){
      console.log('Mover en misma column');
      moveItemInArray(container.data, previousIndex, currentIndex);
    }
    
    if(container !== previousContainer){

      const data: TaskMovedForm = {
        id_task: idTask,
        id_column: Number(currentColumndId)
      }

      transferArrayItem(previousContainer.data, container.data, previousIndex, currentIndex);

      this.movedTask.emit(data);
      
    }


  }

}
