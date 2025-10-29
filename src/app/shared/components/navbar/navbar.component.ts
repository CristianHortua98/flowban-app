import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { JsonPipe } from '@angular/common';
import { ProjectService } from '../../../project/services/project.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  authService = inject(AuthService);
  projectService = inject(ProjectService);

  user = computed(() => this.authService.user());

  projectsResource = rxResource({
    request: () => ({
      idUser: this.user()?.id
    }),
    loader: ({request}) => {
      return this.projectService.getProjectsUser(request.idUser!, { limit: 5, offset: 0 })
    }
  })
  
}
