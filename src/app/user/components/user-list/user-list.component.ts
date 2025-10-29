import { AfterViewInit, ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, OnInit, output, viewChild } from '@angular/core';
import { User } from '../../interfaces/user.interface';
import { RouterLink } from '@angular/router';
import { ButtonStatusComponent } from "../button-status/button-status.component";

@Component({
  selector: 'user-list',
  imports: [RouterLink, ButtonStatusComponent],
  templateUrl: './user-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent{
  
  users = input.required<User[]>();
  changeStatusUser = output<User>();

  emitUserStatusChange(user: User){
    this.changeStatusUser.emit(user);
  }

}
