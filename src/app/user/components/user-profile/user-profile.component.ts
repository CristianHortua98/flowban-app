import { ChangeDetectionStrategy, Component, inject, OnInit, AfterViewInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map, tap } from 'rxjs';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user.service';
import { JsonPipe } from '@angular/common';
import { User } from '../../interfaces/user.interface';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../validators/passwordMatchValidator';
import Swal from 'sweetalert2';
import { NotificationService } from '../../../shared/services/notification.service';
import { userExistValidator } from '../../validators/userExistValidator';


@Component({
  selector: 'app-user-profile',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './user-profile.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfileComponent implements OnInit{

  fb = inject(FormBuilder)
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  usersService = inject(UserService);
  notificationService = inject(NotificationService);
  
  formSubmitted = signal<boolean>(false);
  userSelected = signal<User>(null);

  rolesUser: number[] = [];
  userId = signal<number|string>(null);

  rolesResource = rxResource({
    loader: () => {
      return this.usersService.getRoles()
    }
  })

  userForm = this.fb.group({
    fullname: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80)]],
    num_document: ['', [Validators.required, Validators.min(100000), Validators.max(99999999999999)]],
    email: ['', [Validators.required, Validators.email]],
    username: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(40)], [userExistValidator(this.usersService)]],
    roles: this.fb.control<number[]>([]),
    password: [''],
    password2: [''],
  }, {
    validators: passwordMatchValidator('password', 'password2')
  });

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(({id}) => {
      this.loadUser(id),
      this.userId.set(id)
    })

    if(this.userId() === 'new'){
      this.setPasswordValidator(true);
    }else{
      this.setPasswordValidator(false);
    }


  }
  
  loadUser(id: number){

    if(isNaN(Number(id))){
      return;
    }
    
    this.usersService.getUserById(id).subscribe({
      next: (resp) => {
        this.userSelected.set(resp);
        this.setFormValue();
        this.rolesUser = resp.roles.map(r => r.id);
      }
    })

  }

  setFormValue(){
    const currentRoles = this.userSelected()?.roles.map(r => r.id) ?? [];
    
    this.userForm.reset({
      fullname: this.userSelected().fullname,
      num_document: this.userSelected().num_document,
      email: this.userSelected().email,
      username: this.userSelected().username,
      roles: currentRoles
    })
    
  }

  async saveUser(){

    this.formSubmitted.set(true);

    const isValid = this.userForm.valid;
    // console.log(isValid);
    this.userForm.markAllAsTouched();
  
    if(!isValid){
      this.notificationService.warning(`The form is invalid. Please review it.`)
      return;
    }

    if(!this.isRolFormUser()){
      return;
    }

    const data = {
      fullname: this.userForm.get('fullname').value,
      num_document: +this.userForm.get('num_document').value,
      username: this.userForm.get('username').value,
      password: this.userForm.get('password').value,
      email: this.userForm.get('email').value,
      roles: this.userForm.get('roles').value,
    }

    if(this.userSelected()?.id){
      
      //UPDATE USER

      this.usersService.updateUser(this.userSelected().id, data).subscribe({
        next: (resp) => {
          this.notificationService.success(`User updated correctly.`);
          this.router.navigateByUrl('/users');
        },
        error: (err) => {
          console.log(err);
          this.notificationService.error(`User did not update correctly.`);
        }
      })
      

    }else{

      //CREATE USER

      this.usersService.createUser(data).subscribe({
        next: (resp) => {
          this.notificationService.success('User successfully created.')
          this.router.navigateByUrl('/users')
        },
        error: (err) => {
          console.log(err);
          this.notificationService.error('User could not be created correctly.')
        }
      })
      
    }


  }

  isRolCheckUser(nameRol: string){
    return this.userSelected()?.roles?.some(r => r.name_rol === nameRol);
  }

  onRolesClicked(idRol: number){

    if(this.rolesUser.includes(idRol)){
      this.rolesUser.splice(this.rolesUser.indexOf(idRol), 1);
    }else{
      this.rolesUser.push(idRol);
    }

    this.userForm.patchValue({roles: this.rolesUser});

  }

  private isRolFormUser(): boolean{

    if(this.userForm.get('roles').value.length <= 0){
      this.notificationService.warning(`You must select a Rol.`)
      return false;
    }

    return true;

  }

  private setPasswordValidator(isRequired: boolean){
    
    const validators = isRequired ? [Validators.required, Validators.minLength(5), Validators.maxLength(50), Validators.pattern(/(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/)] : [];

    this.userForm.get('password').setValidators(validators);
    this.userForm.get('password').updateValueAndValidity();

    this.userForm.get('password2').setValidators(validators);
    this.userForm.get('password2').updateValueAndValidity();

  }

}
