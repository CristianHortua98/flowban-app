import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationService } from '../../../shared/components/pagination/pagination.service';
import { AuthService } from '../../../auth/services/auth.service';
import { JsonPipe } from '@angular/common';
import { PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { CardProjectComponent } from "../../components/card-project/card-project.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-projects-page',
  imports: [PaginationComponent, CardProjectComponent, RouterLink],
  templateUrl: './projects-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsPageComponent{

  projectsService = inject(ProjectService);
  paginationService = inject(PaginationService);
  authService = inject(AuthService);

  user = computed(() => this.authService.user());

  projectsPerPage = signal<number>(8);

  projectsUserResource = rxResource({
    request: () => ({
      page: this.paginationService.currentPage() - 1,
      limit: this.projectsPerPage()
    }),
    loader: ({request}) => {
      return this.projectsService.getProjectsUser(this.user().id, {
        offset: request.page * 8,
        limit: request.limit
      })
    }
  })

}