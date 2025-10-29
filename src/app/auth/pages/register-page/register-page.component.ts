import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../../user/services/user.service';
import { NotificationService } from '../../../shared/services/notification.service';
import { userExistValidator } from '../../../user/validators/userExistValidator';
import { passwordMatchValidator } from '../../../user/validators/passwordMatchValidator';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent{

  fb = inject(FormBuilder);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  usersService = inject(UserService);
  notificationService = inject(NotificationService);
  
  formSubmitted = signal<boolean>(false);

  userForm = this.fb.group({
    fullname: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80)]],
    num_document: ['', [Validators.required, Validators.min(100000), Validators.max(99999999999999)]],
    email: ['', [Validators.required, Validators.email]],
    username: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(40)], [userExistValidator(this.usersService)]],
    roles: this.fb.control<number[]>([1]),
    password: [''],
    password2: [''],
  }, {
    validators: passwordMatchValidator('password', 'password2')
  });

  async saveUser(){

    this.formSubmitted.set(true);

    const isValid = this.userForm.valid;
    // console.log(isValid);
    this.userForm.markAllAsTouched();

    if(!isValid){
      this.notificationService.warning(`The form is invalid. Please review it.`)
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


    //CREATE USER
    this.usersService.createUser(data).subscribe({
      next: (resp) => {
        this.notificationService.success('User created, you can now log in with your credentials.')
        this.router.navigateByUrl('/auth/login')
      },
      error: (err) => {
        console.log(err);
        this.notificationService.error(err.error.message)
      }
    })
    
  }


}
