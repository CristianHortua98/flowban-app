import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Column } from '../../interfaces/column.interface';
import { NotificationService } from '../../../shared/services/notification.service';
import Swal from 'sweetalert2';
import { TaskCreateForm } from '../../interfaces/task-create-form.interface';
import { BoardStateService } from '../../services/board-state.service';
import { BoardResourceService } from '../../services/board-resource.service';

@Component({
  selector: 'board-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent{

  fb = inject(FormBuilder);
  notificationService = inject(NotificationService);
  boardStateService = inject(BoardStateService);
  boardResourceService = inject(BoardResourceService);

  column = input.required<Column>();

  formSubmited = signal<boolean>(false);

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]]
  })


  onSaveTask(){

    this.formSubmited.set(true);

    const isValid = this.taskForm.valid;
    
    if(!isValid){
      this.notificationService.warning(`The form is invalid. Please review it.`);
      this.taskForm.markAllAsTouched();
      return;
    }

    const taskData = {
      title: this.taskForm.get('title').value,
      id_project: this.column().project.id,
      id_column: this.column().id,
      status: this.column().title
    };

    this.boardStateService.createTask(taskData).subscribe({
      next: (resp) => {
        // this.notificationService.success(`Task created.`);
        this.boardResourceService.reload();
      },
      error: (err) => {
        this.notificationService.error(err.error.message);
      }
    })
    
    this.taskForm.reset();

  }

}
