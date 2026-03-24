import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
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
  isOpen = signal(false);

  toggleDropdown(event: Event){
    event.stopPropagation();
    this.isOpen.update(v => !v);
  }

  closeDropdown(){
    this.isOpen.set(false);
  }

}
