import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TeacherStore } from '../../../data/uiStore/TeacherStore';
import { TeachingLoadsSnapshot } from '../../../../core/shared/models/teachingLoads.models';
import { ToastrService } from 'ngx-toastr';
import { SemesterCardComponent } from '../../../../core/ui/components/chargeHoraire/mobile/semester-card-component/semester-card-component';
import { SemesterRowComponent } from '../../../../core/ui/components/chargeHoraire/desktop/semester-row-component/semester-row-component';
import { MyDialog } from '../my-dialog/my-dialog';
import { MatDialog } from '@angular/material/dialog';
import { IReclamationDetails } from '../../../../core/shared/models/reclamation.models';
import { computed } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { A11yModule } from '@angular/cdk/a11y';
import {OverlayModule} from '@angular/cdk/overlay';

@Component({
  selector: 'app-charge-horaire',
  imports: [MatIcon, CommonModule,
     SemesterRowComponent, SemesterCardComponent,
      MatDialogModule, A11yModule,OverlayModule
    ],
  templateUrl: './charge-horaire.html',
  styleUrl: './charge-horaire.scss',
  standalone: true,
})
export class ChargeHoraire {
  constructor(    
    protected teacherStore: TeacherStore,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  get yearVM() {
    return this.teacherStore.yearDataVM();
  }

  loads = computed<TeachingLoadsSnapshot | null>(() => {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.teachingLoads : null;
  });
 
  // checkers
  get canVerify(): boolean {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.canVerify() : false;
  }
  get isFullyVerified(): boolean {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.isFullyVerified() : false;
  }


  get canReclaim(): boolean {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.canReclaim() : false;
  }
  get isDisabled(): boolean {
    const vm = this.yearVM;
    return vm.status !== 'ready' || !vm.data.canVerify();
  }



  get sem1Verified(): boolean {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.sem1Verified : false;
  }
  get sem2Verified(): boolean {
    const vm = this.yearVM;
    return vm.status === 'ready' ? vm.data.sem2Verified : false;
  }



  
  // ---- Actions ----
  async verifySem1() {
    const vm = this.yearVM;
    if (vm.status !== 'ready') return;
    await vm.data.verifySem1(); // domain method (no network here)
  }
  async verifySem2() {
    const vm = this.yearVM;
    if (vm.status !== 'ready') return;
    await vm.data.verifySem2();
  }

  async verifyAnnuelAndSubmit() {
    try {
      await this.teacherStore.submitVerification();
      this.toastr.success('Verification submitted successfully.', 'Success', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: 'ngx-toastr toast-success',
      });
    } catch (error) {
      this.toastr.error(
        (error as any)?.error?.message || 'Something went wrong during verification.',
        'Error',
        { timeOut: 3000, positionClass: 'toast-top-center', toastClass: 'ngx-toastr toast-error' },
      );
    }
  }

  async submitReclamation(payload: IReclamationDetails) {
    try {
      await this.teacherStore.submitReclamation(payload);
      this.toastr.success('Reclamation submitted successfully.', 'Success', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: 'ngx-toastr toast-success',
      });
    } catch (error) {
      this.toastr.error(
        (error as any)?.error?.message || 'Something went wrong during reclamation submission.',
        'Error',
        { timeOut: 3000, positionClass: 'toast-top-center', toastClass: 'ngx-toastr toast-error' },
      );
    }
  }

  async openClaimDialog() {
    const loads = this.loads();
    if (!loads) return; // avoid opening with empty data
    const dialogRef = this.dialog.open<MyDialog, any, IReclamationDetails | null>(MyDialog, {
      width: '600px',
      panelClass: 'claim-dialog',
      data: {
        sem1: { c: loads.sem1.C.assigned, td: loads.sem1.TD.assigned, tp: loads.sem1.TP.assigned },
        sem2: { c: loads.sem2.C.assigned, td: loads.sem2.TD.assigned, tp: loads.sem2.TP.assigned },
      },
    });
    dialogRef.afterClosed().subscribe(async (result) => {
     if (result) await this.submitReclamation(result);
    });
  }

  

  // utils for display
  getRowLabel(key: string): string {
    if (key === 'annuel') return 'Annuel';
    if (key === 'sem1') return 'Semestre 1';
    if (key === 'sem2') return 'Semestre 2';
    return "";
  }
  customOrder = (a: any, b: any) => {
    const order = ['sem1', 'sem2', 'annuel'];
    return order.indexOf(a.key) - order.indexOf(b.key);
  };


  public refreshCurrent() {
    const id = this.teacherStore.getSelectedYearId();
    if (id) this.teacherStore.refresh(id);
  }



}
