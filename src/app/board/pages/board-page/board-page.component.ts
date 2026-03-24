import { CdkDrag, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../../project/services/project.service';
import { Project } from '../../../project/interfaces/project.interface';
import { Column, ColumnBoardResponse } from '../../interfaces/column.interface';
import { ColumnBoardComponent } from "../../components/column-board/column-board.component";
import { NotificationService } from '../../../shared/services/notification.service';
import { ModalProjectService } from '../../services/modal-project.service';
import { ColumnForm } from '../../interfaces/column-form.interface';
import { BoardStateService } from '../../services/board-state.service';
import { BoardResourceService } from '../../services/board-resource.service';
import { ModalColumnComponent } from './modal-column.component/modal-column.component';
import { TaskMovedForm } from '../../interfaces/task-moved-form.interface';

@Component({
  selector: 'app-board-page',
  imports: [CdkDrag, ColumnBoardComponent, ModalColumnComponent, CdkDropListGroup],
  templateUrl: './board-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardPageComponent implements OnInit{
  
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  projectsService = inject(ProjectService);
  notificationService = inject(NotificationService);
  modalProjectService = inject(ModalProjectService);
  boardStateService = inject(BoardStateService);
  boardResourceService = inject(BoardResourceService);

  // columns = signal<Column[]>(null);
  project = signal<Project>(null);

  columns = computed(() => this.boardResourceService.columnsResource.value() ?? []);

  
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(({id}) => {
      this.loadProject(id);
      this.boardResourceService.idProject.set(id);
    })
  }


  loadProject(idProject: number){

    this.projectsService.getProjectId(idProject).subscribe({
      next: (resp) => {
        this.project.set(resp);
      },
      error: (err) => {
        this.notificationService.error('Project not found');
        this.router.navigateByUrl('/');
      }
    })

  }

  onDeleteColumn(column: Column){

    this.boardStateService.deleteColumn(column.id).subscribe({
      next: () => {
        this.notificationService.success(`Column: ${column.title} Deleted!`);
        this.boardResourceService.reload();
      },
      error: (err) => {
        this.notificationService.error(err.error?.message || 'Error deleting column');
      }
    })

  }

  onSaveColumnProject(columnForm: ColumnForm){

    this.boardStateService.addColumn(columnForm).subscribe({
      next: () => {
        this.notificationService.success(`Column: ${columnForm.title} created!`);
        this.boardResourceService.reload();
      },
      error: (err) => {
        this.notificationService.error(err.error?.message || 'The Column could not be created.');
      }
    })

  }

  onOpenModalProject(){
    this.modalProjectService.openModal();
  }

  onMovedTask(taskMovedForm: TaskMovedForm){

    const { id_task, id_column } = taskMovedForm;

    this.boardStateService.movedTask(id_task, taskMovedForm).subscribe({
      next: () => {
        this.boardResourceService.reload();
      },
      error: (err) => {
        this.notificationService.error(err.error.message || 'Task not moved');
      }
    })

  }


}
