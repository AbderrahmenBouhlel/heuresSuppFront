import { Component, input } from '@angular/core';
import { IReclamationData, ReclamationStatusEnum } from '../../../../../../../../core/shared/models/reclamation.models';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { DatePipe } from '@angular/common';
import { Input } from '@angular/core';


//  {
//                 id: 'rec-002',
//                 overtime_status_id: 'ot-789',
//                 reclaimed_at: new Date('2023-12-01'),
//                 handled_at: new Date('2023-12-05'),
//                 details: {
//                     reclamationSem1: [],
//                     reclamationSem2: [],
//                     customReclamation: "Overtime rejected due to policy"
//                 },
//                 reclaimed_by: '7',
//                 status: ReclamationStatusEnum.REJECTED,
//                 message: "Already validated by dept head"
//             },
@Component({
  selector: 'app-history-reclamation-card',
  imports: [MatIcon,CommonModule,DatePipe],
  templateUrl: './history-reclamation-card.html',
  styleUrl: './history-reclamation-card.scss'
})
export class HistoryReclamationCard {

  @Input() historyReclamation!: IReclamationData;


  get reclamationStatus() : ReclamationStatusEnum{
    return this.historyReclamation?.status ?? ReclamationStatusEnum.REJECTED;
  }

  get handledAt() : Date|null{
    return this.historyReclamation?.handled_at ? new Date(this.historyReclamation.handled_at) : null;
  }
 
  get reclaimedAt() : Date|null{
    return this.historyReclamation?.handled_at ? new Date(this.historyReclamation.reclaimed_at) : null;
  }
 
  get message(): string{
    return this.historyReclamation?.message ?? "Aucune information fournie.";
  }
}
