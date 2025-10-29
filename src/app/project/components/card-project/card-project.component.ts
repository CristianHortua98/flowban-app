import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../../interfaces/project.interface';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-card-project',
  imports: [RouterLink, SlicePipe],
  templateUrl: './card-project.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardProjectComponent{

  project = input.required<Project>();

}
