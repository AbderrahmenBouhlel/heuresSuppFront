import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-calender-svgicon-component',
  imports: [],
  templateUrl: './calender-svgicon-component.html',
  styleUrl: './calender-svgicon-component.scss'
})
export class CalenderSVGIconComponent {
  @Input() color: string = 'black';
  @Input() width: string = '20';
  @Input() height: string = '20';


}
