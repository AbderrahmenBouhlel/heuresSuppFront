import { Component, computed, effect, OnInit, signal } from '@angular/core';
import { MatDialogRef , MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { LightTeachingLoadsSnapshot } from '../../../../../../../../core/shared/models/teachingLoads.models';
import {extractTeachingLoadChanges,formatTeachingLoadChanges, fromTeachingLoads} from '../../../../../data/helpers/teachingLoads.helpers';
import { TeachingLoadChange , TeachingLoadsSnapshot } from '../../../../../../../../core/shared/models/teachingLoads.models';

import { ToastrService } from 'ngx-toastr';
import { IReclamationDetails, ReclAcceptance, NotifAcceptance} from '../../../../../../../../core/shared/models/reclamation.models';
import { ReclamationMessagesGenerator,NotificationMessagesGenerator } from '../../../../../../../../core/shared/models/reclamation.models';
import { SemCode } from '../../../../../../../../core/shared/models/teachingLoads.models';
import { CoursesTypes } from '../../../../../../../../core/shared/models/teachingLoads.models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export type AcceptDialogueInput = {
  teachingLoads: TeachingLoadsSnapshot,
  reclamationDetails:IReclamationDetails
}
export interface AcceptDialogueResult {
  changes: TeachingLoadChange[];
  reclamationMessage: ReclAcceptance ;
  notificationMessage: string;
}


@Component({
  selector: 'app-accept-dialogue',
  imports: [FormsModule, CommonModule],
  templateUrl: './accept-dialogue.html',
  styleUrl: './accept-dialogue.scss'
})

export class AcceptDialogue{

  newTeachingLoad = signal<LightTeachingLoadsSnapshot>(null!)
  originalTeachignLoads = signal<TeachingLoadsSnapshot>(null!)
  reclamationDetails = signal<IReclamationDetails>(null!)

  tempTeachingLoads: LightTeachingLoadsSnapshot = {
    sem1: { C: 0, TD: 0, TP: 0 },
    sem2: { C: 0, TD: 0, TP: 0 }
  };

  teachingLoadChanges = signal<TeachingLoadChange[]>([]);
  teacherNotificationMessage = signal<NotifAcceptance | "Aucune modification n'a été apportée aux charges horaires.">("Aucune modification n'a été apportée aux charges horaires.");


  constructor(
      private ref: MatDialogRef<AcceptDialogue, AcceptDialogueResult>,
      @Inject(MAT_DIALOG_DATA) public data: AcceptDialogueInput ,
      private toastr: ToastrService
    ) {
      
    this.originalTeachignLoads.set(JSON.parse(JSON.stringify(data.teachingLoads)));

    // intilize newTeachingLoads and tempTeachingLoads with light version of the previus teachingLoads
    const lightTeachingLoads = fromTeachingLoads(data.teachingLoads);
    this.newTeachingLoad.set(JSON.parse(JSON.stringify(lightTeachingLoads)));
    this.tempTeachingLoads = JSON.parse(JSON.stringify(lightTeachingLoads));

    // inilize reclmationDetails
    this.reclamationDetails.set(data.reclamationDetails);

    // compute the changes message whenever newTeachingLoad or prevTeachingLoad changes
    // in the same time changesMessage can be editable by user
    effect(() => {
      const changes = extractTeachingLoadChanges(this.originalTeachignLoads(), this.newTeachingLoad())
      this.teachingLoadChanges.set(changes);
      if (changes.length === 0) {
        this.teacherNotificationMessage.set("Aucune modification n'a été apportée aux charges horaires.");
        return;
      }
      const changesMessage = formatTeachingLoadChanges(changes);
      this.teacherNotificationMessage.set(NotificationMessagesGenerator.ACCEPTANCE_WITH_CHANGES(changesMessage));
    });

  }

  // apply chnages from tempTeachingLoads to newTeachingLoad signal and handle hiding the update btn
  applyChange(sem: SemCode, course: CoursesTypes) {
    this.tempTeachingLoads[sem][course] =  this.tempTeachingLoads[sem][course] ?? 0;
    const newValue = this.tempTeachingLoads[sem][course];
    this.newTeachingLoad.update(prev => ({
      ...prev,
      [sem]: {
        ...prev[sem],
        [course]: newValue
      }
    }));
  }

  onUpdate(sem: SemCode, course: CoursesTypes, btn: HTMLElement) {
    this.applyChange(sem, course);
    btn.style.display = 'none';
  }
  onInputBlur(ev: FocusEvent, btnElem?: HTMLElement,inputElement?: HTMLInputElement , sem?: SemCode, course?: CoursesTypes) {
    // First try the reliable FocusEvent.relatedTarget (who receives focus next)
    const related = (ev as any).relatedTarget as HTMLElement | null;

    // If relatedTarget is the button, keep the activeInput visible
    if (related === btnElem) {
      // do nothing — keep activeInput set so button stays visible and click will fire
      return;
    }
    if (btnElem) btnElem.style.display = 'none';
    const currentValue = this.tempTeachingLoads[sem!][course!];
    const previousValue = this.newTeachingLoad()[sem!][course!] || 0;

    if (currentValue !== previousValue) {
      if (inputElement) {
        inputElement.value = previousValue.toString();
      }
    } 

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
    return this.teachingLoadChanges().length === 0;
  });


  public getPreviousValue(semCode:SemCode ,courseType:CoursesTypes):number{
    return this.originalTeachignLoads()[semCode][courseType].assigned || 0;
  }


  onAccept(){
    if (this.teachingLoadChanges().length === 0){
      // close the dialog with no changes and no admin Message
      this.ref.close();
      this.toastr.warning('Aucune modification n\'a été apportée à charge horaire de l enseignant.', 'Attention', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: 'ngx-toastr toast-warning'
      });
      return;
    }
    const changes = extractTeachingLoadChanges(this.originalTeachignLoads(),this.newTeachingLoad());
    const chnagesMessage = formatTeachingLoadChanges(changes);
    this.ref.close({
      changes:changes,
      reclamationMessage:ReclamationMessagesGenerator.ACCEPTANCE_WITH_CHANGES(chnagesMessage),
      notificationMessage:this.teacherNotificationMessage()
    });
  }


  onCancel() {
    this.ref.close();
  }
}
