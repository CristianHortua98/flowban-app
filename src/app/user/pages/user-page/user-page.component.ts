import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserListComponent } from "../../components/user-list/user-list.component";
import { Router, RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user.service';
import { PaginationService } from '../../../shared/components/pagination/pagination.service';
import { PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { User } from '../../interfaces/user.interface';
import { NotificationService } from '../../../shared/services/notification.service';
import { SearchInputComponent } from "../../../shared/components/search-input/search-input.component";

@Component({
  selector: 'app-user-page',
  imports: [UserListComponent, PaginationComponent, RouterLink, SearchInputComponent],
  templateUrl: './user-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserPageComponent implements OnInit{

  usersService = inject(UserService);
  paginationService = inject(PaginationService);
  notificationService = inject(NotificationService);

  usersPerPage = signal<number>(10);
  searchTxt = signal<string>(null);

  ngOnInit(): void {

    // ClassicEditor
    //   .create(document.querySelector('.editor') as HTMLElement, {
    //     // ckfinder: {
    //     //   uploadUrl: ''
    //     // }
    //   })
    //   .catch(error => console.error(error))

  }

  usersResource = rxResource({
    request: () => ({
      page: this.paginationService.currentPage() - 1,
      limit: this.usersPerPage(),
      query: this.searchTxt()
    }),
    loader: ({request}) => {
      return this.usersService.getUsers({
        offset: request.page * 10,
        limit: request.limit,
        query: request.query
      })
    }
  })

  onChangeStatusUser(user: User){
    this.usersService.changeStatusUser(user.id).subscribe({
      next: (resp) => {
        this.notificationService.success(`Status User: ${user.username} updated.`);
        this.usersResource.reload();
      }
    })
  }

  // reloadTableUser(user: User){
  //   this.usersResource.reload();
  // }

}
