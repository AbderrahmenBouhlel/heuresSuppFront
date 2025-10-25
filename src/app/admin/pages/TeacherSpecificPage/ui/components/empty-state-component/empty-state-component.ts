import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Input } from '@angular/core';
@Component({
  selector: 'app-empty-state-component',
  imports: [MatIcon],
  templateUrl: './empty-state-component.html',
  styleUrl: './empty-state-component.scss'
})
export class EmptyStateComponent {
  @Input() icon: string = "folder"; // material icon name
  @Input() title: string = "Aucune donnée disponible";
  @Input() message: string = "Aucune information trouvée pour cette section.";
}
