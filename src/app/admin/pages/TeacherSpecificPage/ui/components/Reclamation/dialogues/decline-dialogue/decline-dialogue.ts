import { Component, computed, signal } from '@angular/core';
import { MatDialogRef , MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { IReclamationDetails } from '../../../../../../../../core/shared/models/reclamation.models';
import { SemCode } from '../../../../../../../../core/shared/models/teachingLoads.models';
import { CoursesTypes } from '../../../../../../../../core/shared/models/teachingLoads.models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


export type DeclineDialogueData = {
  reclamationDetails:IReclamationDetails
}


@Component({
  selector: 'app-decline-dialogue',
  imports: [FormsModule, CommonModule],
  templateUrl: './decline-dialogue.html',
  styleUrl: './decline-dialogue.scss'
})

export class DeclineDialogue {

  reclamationDetails = signal<IReclamationDetails>(null!)

  justificationMessage = signal<string>('');


  constructor(
      private ref: MatDialogRef<DeclineDialogue, string>,
      @Inject(MAT_DIALOG_DATA) public data: DeclineDialogueData ,
      private toastr: ToastrService
    ) {
    this.reclamationDetails.set(data.reclamationDetails);
  }



  get sem1Claims() {
    return this.reclamationDetails()?.reclamationSem1 || [];
  }

  get sem2Claims() {
    return this.reclamationDetails()?.reclamationSem2 || [];
  }

  get reclmationMessage(){
    return this.reclamationDetails()?.customReclamation || '';
  }

  get semCodes(): SemCode[] {
    return ["sem1", "sem2"];
  }
  get courseTypes(): CoursesTypes[] {
    return ["C", "TD", "TP"];
  }

  isPending = computed(() => {
    return this.justificationMessage().trim().length === 0;
  });

  onAccept(){
    this.ref.close(this.justificationMessage());
  }


  onCancel() {
    this.ref.close();
  }
}
