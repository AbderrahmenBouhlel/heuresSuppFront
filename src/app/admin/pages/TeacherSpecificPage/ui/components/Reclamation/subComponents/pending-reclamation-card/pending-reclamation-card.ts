import { Component, Input , Output,EventEmitter } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { DatePipe } from '@angular/common';
import { IReclamationData } from '../../../../../../../../core/shared/models/reclamation.models';
import { getRelativeDuration } from '../../../../../../../../core/helpers/getRelativeDuration';


const reclamationInvalidStatus: IReclamationData = {
  id: '5',
  overtime_status_id: 'os_105',
  reclaimed_at: new Date(),
  handled_at: null,
  details: {
    reclamationSem1: ['c'],
    reclamationSem2: ['td'],
    customReclamation: 'Check invalid status'
  },
  reclaimed_by: 'teacher202',
  status: 'unknown' as any, // backend returned unexpected status
  message: null
};


@Component({
  selector: 'app-pending-reclamation-card',
  imports: [MatIcon,DatePipe],
  templateUrl: './pending-reclamation-card.html',
  styleUrl: './pending-reclamation-card.scss'
})
export class PendingReclamationCard {
  @Input() pendingReclamation!: IReclamationData;
  @Output() accept = new EventEmitter<IReclamationData>();
  @Output() declineWithJustification = new EventEmitter<IReclamationData>();
  @Output() declineWithoutJustification = new EventEmitter<void>();

  formatDuration(date: Date | string): string {
    const targetDate = typeof date === 'string' ? new Date(date) : date;
    return getRelativeDuration(targetDate);
  }


  get sem1Claims() {
    return this.pendingReclamation?.details?.reclamationSem1 || [];
  }

  get sem2Claims() {
    return this.pendingReclamation?.details?.reclamationSem2|| [];
  }



  get reclmationMessage(){
    return this.pendingReclamation?.details?.customReclamation || '';
  }


  get reclaimedAt(){
    return this.pendingReclamation?.reclaimed_at ? new Date(this.pendingReclamation.reclaimed_at) : null;
  }




  public acceptReclmation(){
    this.accept.emit(this.pendingReclamation);
  }

  public declineWithJust(){
    this.declineWithJustification.emit(this.pendingReclamation);
  }

  public declineWithOutJust(){
    this.declineWithoutJustification.emit();
  }

}
