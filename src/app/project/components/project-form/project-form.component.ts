import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { NotificationService } from '../../../shared/services/notification.service';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-project-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './project-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectFormComponent implements OnInit{

  fb = inject(FormBuilder);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  projectsService = inject(ProjectService);
  notificationService = inject(NotificationService);

  formSubmited = signal<boolean>(false);
  projectSelected = signal<Project>(null);
  projectId = signal<number|string>(null);

  projectForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
    description: ['', [Validators.required]]
  })

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(({id}) => {
      this.projectId.set(id);
      this.loadProject(id);
    })

  }

  loadProject(id: number){

    if(isNaN(Number(id))){
      return;
    }

    this.projectsService.getProjectId(id).subscribe({
      next: (resp) => {
        this.projectSelected.set(resp);
        this.setFormValue();
      }
    })

  }

  setFormValue(){

    this.projectForm.reset({
      title: this.projectSelected().title,
      description: this.projectSelected().description
    })

  }

  saveProject(){

    this.formSubmited.set(true);

    const isValid = this.projectForm.valid;

    this.projectForm.markAllAsTouched();

    if(!isValid){
      this.notificationService.warning(`The form is invalid. Please review it.`);
      return;
    }

    const data = {
      title: this.projectForm.get('title').value,
      description: this.projectForm.get('description').value
    };

    if(this.projectSelected()?.id){

      //UPDATE PROJECT
      this.projectsService.updateProject(this.projectSelected().id, data).subscribe({
        next: (resp) => {
          this.notificationService.success(`Project updated correctly`);
          this.router.navigateByUrl('/projects');
        },
        error: (err) => {
          console.log(err);
          this.notificationService.error(`Project did not update correctly.`);
        }
      })

    }else{

      //CREATE PROJECT
      this.projectsService.createProject(data).subscribe({
        next: (resp) => {
          this.notificationService.success(`Project successfully created.`);
          this.router.navigateByUrl('/projects');
        },
        error: (err) => {
          console.log(err);
          this.notificationService.error(`Project could not be created correctly.`);
        }
      })

    }


  }

}
