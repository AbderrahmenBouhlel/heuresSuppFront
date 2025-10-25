import { Component } from '@angular/core';
import { Input } from '@angular/core';


@Component({
  selector: 'app-home-svgicon-component',
  imports: [],
  templateUrl: './home-svgicon-component.html',
  styleUrl: './home-svgicon-component.scss'
})
export class HomeSVGIconComponent {
  @Input() color: string = 'black';
}
