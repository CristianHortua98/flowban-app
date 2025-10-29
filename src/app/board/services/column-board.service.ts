import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Column, ColumnBoardResponse } from '../interfaces/column.interface';
import { ColumnForm } from '../interfaces/column-form.interface';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class ColumnBoardService{

  private http = inject(HttpClient);

  getColumnsProject(idProject: number): Observable<Column[]>{

    return this.http.get<Column[]>(`${baseUrl}/projects/columns/columnsproject/${idProject}`);

  }

  deleteColumn(idColumn: number){

    return this.http.delete(`${baseUrl}/projects/columns/${idColumn}`);

  }

  addColumnProject(columnForm: ColumnForm){

    return this.http.post(`${baseUrl}/projects/columns`, columnForm);

  }


}
