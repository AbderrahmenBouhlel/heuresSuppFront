import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { IReclamationDetails } from '../../../../core/shared/models/reclamation.models';

@Component({
  selector: 'app-my-dialog',
  imports: [CommonModule, FormsModule],
  templateUrl: './my-dialog.html',
  styleUrl: './my-dialog.scss',
  standalone: true,
})
export class MyDialog {
  sem1 = {
    c: false,
    td: false,
    tp: false
  };

  sem2 = {
    c: false,
    td: false,
    tp: false
  };

  message: string = '';

   constructor(
    private ref: MatDialogRef<MyDialog, IReclamationDetails | null>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
  ) {}

  cancel() {
    this.ref.close(null);
  }

  submit() {
    const payload: IReclamationDetails = {
       reclamationSem1: Object.entries(this.sem1)
        .filter(([_, v]) => v)
        .map(([k]) => k as "c" | "td" | "tp"),

      reclamationSem2: Object.entries(this.sem2)
        .filter(([_, v]) => v)
        .map(([k]) => k as "c" | "td" | "tp"),
        
      customReclamation: this.message
    };
    // prevent of sending empty reclmation
    if (payload.reclamationSem1.length === 0 && payload.reclamationSem2.length === 0 && !payload.customReclamation) {
      this.ref.close(null);
      this.toastr.error('Aucune réclamation à envoyer', 'Attention', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: 'ngx-toastr toast-warning'
      });
      return;
    }
    this.ref.close(payload);
  }
}
