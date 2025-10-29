import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavbarComponent } from "../../../shared/components/navbar/navbar.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-project-layout',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './project-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectLayoutComponent { }
