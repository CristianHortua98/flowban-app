import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Pagination } from '../../shared/interfaces/pagination.interface';
import { Observable, of, tap } from 'rxjs';
import { User, UserResponse } from '../interfaces/user.interface';
import { environment } from '../../../environments/environment';
import { Rol } from '../../auth/interfaces/user.interface';
import { UserForm } from '../interfaces/user-form.interface';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  getUsers(pagination: Pagination): Observable<UserResponse>{

    const { limit = 10, offset = 0, query = '' } = pagination;

    let params: any = {
      limit,
      offset
    }

    if (query && query.trim() !== '') {
      params.query = query.trim();
    }

    return this.http.get<UserResponse>(`${baseUrl}/users`, {
      params
    })
      .pipe(
        // tap(resp => console.log(resp))
      )

  }

  getRoles(): Observable<Rol[]>{
    return this.http.get<Rol[]>(`${baseUrl}/users/roles`)
      .pipe(
        // tap(resp => console.log(resp))
      )
  }

  getUserById(id: number|string): Observable<User>{

    if(id === 'new'){
      return of();
    }

    return this.http.get<User>(`${baseUrl}/users/${id}`)
      .pipe(
        // tap(resp => console.log(resp))
      )

  }

  createUser(userForm: UserForm): Observable<User>{

    return this.http.post<User>(`${baseUrl}/users`, userForm);

  }

  updateUser(idUser: number, userForm: UserForm): Observable<User> {

    return this.http.patch<User>(`${baseUrl}/users/${idUser}`, userForm);

  }

  changeStatusUser(idUser: number): Observable<User> {

    return this.http.patch<User>(`${baseUrl}/users/changestatus/${idUser}`, {});

  }

  getUserByUsername(username: string): Observable<User> {

    return this.http.get<User>(`${baseUrl}/users/findusername/${username}`);

  }

  getExistUsername(username: string): Observable<boolean>{

    return this.http.get<boolean>(`${baseUrl}/users/existuser/${username}`);

  }

}
