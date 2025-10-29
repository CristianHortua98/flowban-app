import { ChangeDetectionStrategy, Component, inject, OnInit, output, signal } from '@angular/core';
import { ModalProjectService } from '../../../services/modal-project.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NotificationService } from '../../../../shared/services/notification.service';
import { ColumnForm } from '../../../interfaces/column-form.interface';

@Component({
  selector: 'app-modal-project',
  imports: [ReactiveFormsModule],
  templateUrl: './modal-project.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalProjectComponent implements OnInit{
  
  fb = inject(FormBuilder);
  activatedRoute = inject(ActivatedRoute);
  
  modalProjectService = inject(ModalProjectService);
  notificationService = inject(NotificationService);
  
  formSubmitted = signal<boolean>(false);
  projectId = signal<number>(null);
  
  columnForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]]
  })

  addColumn = output<ColumnForm>();
  
  ngOnInit(): void {

    this.activatedRoute.params.subscribe(({id}) => {
      this.projectId.set(id);
    })

  }

  onCloseModalProject(){
    this.modalProjectService.closeModal();
  }

  onSaveColumn(){

    this.formSubmitted.set(true);

    const isValid = this.columnForm.valid;

    this.columnForm.markAllAsTouched();

    if(!isValid){
      this.notificationService.warning(`The form is invalid. Please review it.`)
      return;
    }

    const data = {
      title: this.columnForm.get('title').value,
      id_project: this.projectId()
    }

    this.addColumn.emit(data);
    this.columnForm.reset();
    this.onCloseModalProject();

  }

}
