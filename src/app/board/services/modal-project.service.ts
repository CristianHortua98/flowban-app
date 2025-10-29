import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root'
})
export class ModalProjectService {

  private _hiddenModal = signal<boolean>(true);

  get hiddenModal(){
    return this._hiddenModal;
  }

  openModal(){
    this._hiddenModal.set(false);
  }

  closeModal(){
    this._hiddenModal.set(true);
  }


}
