import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-logout-svgicon-component',
  imports: [],
  templateUrl: './logout-svgicon-component.html',
  styleUrl: './logout-svgicon-component.scss'
})
export class LogoutSVGIconComponent {
  @Input() color: string = 'black';

}
