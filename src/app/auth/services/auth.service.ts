import { computed, inject, Injectable, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../../environments/environment';
import { User } from '../interfaces/user.interface';
import { catchError, map, Observable, of, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { LoginResponse } from '../interfaces/login-response.interface';
import { Router } from '@angular/router';

type AuthStatus = 'checking'|'authenticated'|'not-authenticated';
const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User|null>(null);
  private _token = signal<string|null>(localStorage.getItem('token'));

  private http = inject(HttpClient);
  private router = inject(Router);

  // checkStatusResource = rxResource({
  //   loader: () => this.checkStatus()
  // })

  authStatus = computed<AuthStatus>(() => {
    if(this._authStatus() === 'checking'){
      return 'checking';
    }

    if(this._user()){
      return 'authenticated';
    }

    return 'not-authenticated';

  });

  user = computed<User|null>(() => this._user());
  token = computed(() => this._token());


  login(username: string, password: string): Observable<boolean>{

    return this.http.post<LoginResponse>(`${baseUrl}/auth/login`, {
      username: username,
      password: password
    }).pipe(
      map(resp => this.handleAuthSuccess(resp)),
      // catchError((error: any) => {
      //   this.handleAuthError(error);
      //   return throwError(() => error);
      // })
    )

  }

  checkStatus(): Observable<boolean>{

    const token = localStorage.getItem('token');

    if(!token){
      this._authStatus.set('not-authenticated');
      return of(false);
    }

    return this.http.get<LoginResponse>(`${baseUrl}/auth/check-status`)
      .pipe(
        map(resp => this.handleAuthSuccess(resp)),
        catchError((err: any) => {
          this.logout();
          return of(false);
        })
      )

  }

  logout(){

    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated');

    localStorage.removeItem('token');
    this.router.navigateByUrl('/auth');

    
  }


  private handleAuthSuccess(resp: LoginResponse){

    this._user.set(resp.user);
    this._authStatus.set('authenticated');
    this._token.set(resp.token);
    localStorage.setItem('token', resp.token);

    return true;

  }

}
