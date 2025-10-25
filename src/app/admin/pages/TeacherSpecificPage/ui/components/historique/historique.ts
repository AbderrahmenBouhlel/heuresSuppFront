import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITeacherHistory } from '../../../data/models/models';
import { LoadState } from '../../../../../../core/shared/models/models';
import { DisplayFormatPipe } from '../../../../../../core/ui/pipes/displayFormat/display-format-pipe';
@Component({
  selector: 'app-historique',
  imports: [CommonModule, DisplayFormatPipe],
  templateUrl: './historique.html',
  styleUrl: './historique.scss'
})
export class Historique {
  history = input<LoadState<ITeacherHistory[]>>({status:'loading'})
  
  get historyVM() : LoadState<ITeacherHistory[]> {
    const history = this.history();
    if (history.status === 'ready'){
      return {
        status: 'ready',
        data  : history.data.sort((a,b) => b.academicYearCode.localeCompare(a.academicYearCode))
      };
    }
    return this.history();
  }

}
