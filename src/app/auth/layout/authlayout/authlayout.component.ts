import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-authlayout',
  imports: [RouterOutlet],
  templateUrl: './authlayout.component.html',
  styleUrl: './authlayout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthlayoutComponent { }
