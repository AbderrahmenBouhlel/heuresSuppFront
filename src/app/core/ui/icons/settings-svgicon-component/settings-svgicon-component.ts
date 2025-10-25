import { Component } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  selector: 'app-settings-svgicon-component',
  imports: [],
  templateUrl: './settings-svgicon-component.html',
  styleUrl: './settings-svgicon-component.scss'
})
export class SettingsSVGIconComponent {
  @Input() color: string = 'black';

}
