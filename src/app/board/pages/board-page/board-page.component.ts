import { CdkDrag } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../../project/services/project.service';
import { Project } from '../../../project/interfaces/project.interface';
import { Column, ColumnBoardResponse } from '../../interfaces/column.interface';
import { ColumnBoardService } from '../../services/column-board.service';
import { ColumnBoardComponent } from "../../components/column-board/column-board.component";
import { NotificationService } from '../../../shared/services/notification.service';
import { ModalProjectService } from '../../services/modal-project.service';
import { ModalProjectComponent } from "./modal-project.component/modal-project.component";
import { ColumnForm } from '../../interfaces/column-form.interface';

@Component({
  selector: 'app-board-page',
  imports: [CdkDrag, ColumnBoardComponent, ModalProjectComponent],
  templateUrl: './board-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardPageComponent implements OnInit{
  
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  projectsService = inject(ProjectService);
  columnBoardService = inject(ColumnBoardService);
  notificationService = inject(NotificationService);
  modalProjectService = inject(ModalProjectService);

  project = signal<Project>(null);
  columns = signal<Column[]>(null);

  
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(({id}) => {
      this.loadProject(id);
      this.loadColumnsProject(id);
    })
  }


  loadColumnsProject(idProject: number){

    this.columnBoardService.getColumnsProject(idProject).subscribe({
      next: (resp) => {
        this.columns.set(resp);
      }
    })

  }

  loadProject(idProject: number){

    this.projectsService.getProjectId(idProject).subscribe({
      next: (resp) => {
        this.project.set(resp);
      },
      error: (err) => {
        this.router.navigateByUrl('/');
      }
    })

  }

  onDeleteColumn(column: Column){

    this.columnBoardService.deleteColumn(column.id).subscribe({
      next: (resp) => {
        this.notificationService.success(`Column: ${column.title} Deleted!`);
        this.loadColumnsProject(column.project.id);
      },
      error: (err) => {
        this.notificationService.error(`The Column could not be deleted.`);
      }
    })

    
  }

  onSaveColumnProject(columnForm: ColumnForm){

    this.columnBoardService.addColumnProject(columnForm).subscribe({
      next: (resp) => {
        this.notificationService.success(`Column: ${columnForm.title} created!`);
        this.loadColumnsProject(columnForm.id_project);
      },
      error: (err) => {
        this.notificationService.error(`The Column could not be created.`);
      }
    })

  }

  onOpenModalProject(){
    this.modalProjectService.openModal();
  }


}
