import { Component } from '@angular/core';
import { NavbarComponent } from "../../../shared/components/navbar/navbar.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-board-layaout',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './board-layaout.component.html',
  styleUrl: './board-layaout.component.css'
})
export class BoardLayaoutComponent {

}
