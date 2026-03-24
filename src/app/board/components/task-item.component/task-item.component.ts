import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Task } from '../../interfaces/task.interface';
import { CdkDrag } from '@angular/cdk/drag-drop';

@Component({
  selector: 'board-task-item',
  imports: [CdkDrag],
  templateUrl: './task-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskItemComponent{

  task = input.required<Task>();

}
