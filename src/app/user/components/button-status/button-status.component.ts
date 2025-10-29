import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { User } from '../../interfaces/user.interface';
import { UserService } from '../../services/user.service';
import { NotificationService } from '../../../shared/services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'user-button-status',
  imports: [],
  templateUrl: './button-status.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonStatusComponent{

  usersService = inject(UserService);
  notificationService = inject(NotificationService);

  router = inject(Router);

  user = input.required<User>();
  changeStatusUser = output<User>();


  onChangeStatus(user: User){
    this.changeStatusUser.emit(user);
  }

}
