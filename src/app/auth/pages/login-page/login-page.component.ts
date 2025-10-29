import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  hasError = signal(false);
  errorMessage = signal<string>('');

  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(20)]],
    password: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(30)]]
  })

  onLogin(){

    // console.log(this.loginForm);

    if(this.loginForm.invalid){
      this.hasError.set(true);
      this.errorMessage.set('Please complete the form.');
      setTimeout(() => {
        this.hasError.set(false);
        this.errorMessage.set('');
      }, 2000);
      return;
    }

    const { username, password } = this.loginForm.value;

    this.authService.login(username!, password!)
      .subscribe({
        next: (isAuthenticated) => {
          this.router.navigateByUrl('/');
          return;
        },
        error: (error) => {
          // console.log(error);
          this.hasError.set(true);
          this.errorMessage.set(error.error.message);
          setTimeout(() => {
            this.hasError.set(false);
            this.errorMessage.set('');
          }, 2000);
        }
      })

  }

}
