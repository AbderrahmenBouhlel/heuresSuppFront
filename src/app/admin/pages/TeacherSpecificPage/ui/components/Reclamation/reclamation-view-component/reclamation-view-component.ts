import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryReclamationCard } from '../subComponents/history-reclamation-card/history-reclamation-card';
import { IReclamationData } from '../../../../../../../core/shared/models/reclamation.models';
import { TeachingLoadsSnapshot } from '../../../../../../../core/shared/models/teachingLoads.models';
import { LoadState } from '../../../../../../../core/shared/models/models';
import { PendingReclamationCard } from '../subComponents/pending-reclamation-card/pending-reclamation-card';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import {fromTeachingLoads } from '../../../../data/helpers/teachingLoads.helpers';
import { AcceptDialogue } from '../dialogues/accept-dialogue/accept-dialogue';
import { AcceptDialogueInput , AcceptDialogueResult } from '../dialogues/accept-dialogue/accept-dialogue';
import { DeclineDialogueData } from '../dialogues/decline-dialogue/decline-dialogue';
import { DeclineDialogue } from '../dialogues/decline-dialogue/decline-dialogue';
import { TSpecifiqueStore } from '../../../../data/store/TSpecifiqueStore';
import { ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-reclamation-view-component',
  imports: [CommonModule,PendingReclamationCard,HistoryReclamationCard,MatIcon],
  templateUrl: './reclamation-view-component.html',
  styleUrl: './reclamation-view-component.scss'
})
export class ReclamationViewComponent {
  
  showFullHistory = signal(false);


  constructor(
    private dialog:MatDialog,
    private tSpecificStore:TSpecifiqueStore,
    private toaster:ToastrService
  ){}

  toogleShowFullHistory() {
    this.showFullHistory.set(!this.showFullHistory());
  }

  isReadyWithData(vm: LoadState<IReclamationData|null>): vm is { status: "ready"; data: IReclamationData } {
    return vm.status === "ready" && vm.data !== null;
  }


  pendingReclamations = computed<LoadState<IReclamationData | null>>(()=>{
    return this.tSpecificStore.pendingReclamationVM();
  });
  reclamationsHistory = computed<LoadState<IReclamationData[]>>(()=>{
    return this.tSpecificStore.reclamationHistoryVM();
  });

   teachingLoads$ = computed<LoadState<TeachingLoadsSnapshot>>(()=>{
    return this.tSpecificStore.teachingLoadsVM();
   });



  acceptReclmation(reclmation :IReclamationData){
    const teachingLaodsVM = this.teachingLoads$()
    if (teachingLaodsVM.status !== "ready"){
      console.warn('teaching loads not ready')
      return;
    }
    const teacherLoads: TeachingLoadsSnapshot = teachingLaodsVM.data
    const dialogData :AcceptDialogueInput = {
      teachingLoads: teacherLoads,
      reclamationDetails: reclmation.details
    };

    const dialogRef = this.dialog.open<AcceptDialogue, AcceptDialogueInput, AcceptDialogueResult>(AcceptDialogue, {
          width: '600px',
          panelClass: 'accept-claim-dialog',
          data: dialogData
    });
    dialogRef.afterClosed().subscribe(async (result: AcceptDialogueResult | undefined) => {
      if (result) {
        console.log('accepted with changes', result);
        if (!result) return
        await this.handleReclamationAcceptence(result);
      }
    });
  }

  declineWithJustification(reclmation :IReclamationData){
    const dialogData :DeclineDialogueData = {
      reclamationDetails: reclmation.details
    };
    const dialogRef = this.dialog.open<DeclineDialogue, DeclineDialogueData, string>(DeclineDialogue, {
          width: '600px',
          panelClass: 'accept-claim-dialog',
          data: dialogData
    });
    dialogRef.afterClosed().subscribe(async (result: string| undefined) => {
      if (!result) return
      console.log('declined with justification', result);
      await this.handleReclamationRejection(result);
    });
  }

  async decline(){
    await this.handleReclamationRejection();
  }



  private showToast(
  type: 'success' | 'error' | 'info' | 'warning',
  message: string,
  title: string = '',
  timeOut: number = 3000
  ) {
    const toastOptions = {
      timeOut,
      positionClass: 'toast-top-center',
      toastClass: `ngx-toastr toast-${type}`
    };

    switch (type) {
      case 'success':
        this.toaster.success(message, title, toastOptions);
        break;
      case 'error':
        this.toaster.error(message, title, toastOptions);
        break;
      case 'info':
        this.toaster.info(message, title, toastOptions);
        break;
      case 'warning':
        this.toaster.warning(message, title, toastOptions);
        break;
    }
  }


  private async handleReclamationAcceptence(result:AcceptDialogueResult) {
    try{
          const {changes , reclamationMessage , notificationMessage} = result;
          if (changes.length === 0) {
            console.info('No changes to apply for this reclamation');
            this.showToast('info','No changes applied','This reclamation remains unchanged.');
            return; // Exit early, nothing else happens
          }
          await this.tSpecificStore.acceptCurrentYearReclamation(changes , reclamationMessage,notificationMessage);
          // success message
         this.showToast(
            'success',
            'Réclamation traitée avec succès',
            'Le statut de la réclamation a été mis à jour, et les modifications de charge horaire ont été appliquées avec succès.',
            5000
          );


      } catch(error){
        console.error('error while changing teaching loads', error)
        // Error message
        this.showToast('error', 'Failed to update teaching loads','error',3000);
      }

  }


  private async handleReclamationRejection(adminJustification?: string) {
    try {
      await this.tSpecificStore.declinePendingReclamation(adminJustification);

      // success toast for rejection
      this.showToast(
        'success',
        adminJustification
          ? `La réclamation a été rejetée avec la justification suivante : "${adminJustification}".`
          : `La réclamation a été rejetée sans modification.`,
        'Réclamation rejetée',
        5000
      );

    } catch (error) {
      console.error('error while rejecting reclamation', error);
      this.showToast(
        'error',
        'Échec du rejet',
        'Une erreur est survenue lors du traitement de la réclamation.',
        3000
      );
    }
  }

}


