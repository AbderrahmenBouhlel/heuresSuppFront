import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TeacherStore } from '../../../data/uiStore/TeacherStore';
import { ProcessStatusEnum } from '../../../../core/shared/models/overtimeProcess.models';
@Component({
  selector: 'app-paiment-docs',
  imports: [MatIcon,CommonModule],
  templateUrl: './paiment-docs.html',
  styleUrl: './paiment-docs.scss'
})
export class PaimentDocs {


  constructor(private teacherStore: TeacherStore) {}
  downloadPaymentMemo() {
    // Logic to download the payment memory document
    alert('Downloading payment memory document...');
  }

  downloadReceipt() {
    // Logic to download the receipt document
    alert('Downloading receipt document...');
  }


  
  get isReadyToDownload() :boolean {
    let year = this.yearVM();
    if (year.status !== 'ready') return false;
    return year.data.canDownloadRecu();
  }

  get isDisabled(): boolean {
    return !this.isReadyToDownload;
  }

  get yearVM(){
    return this.teacherStore.yearDataVM;
  }

}
