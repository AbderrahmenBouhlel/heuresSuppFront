import { Component, Output, EventEmitter } from '@angular/core';
import { Input } from '@angular/core';
import { AnnuelLoad, SemLoad } from '../../../../../shared/models/teachingLoads.models';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';


export type SemesterRowMode = 'teacher' | 'admin';


@Component({
  selector: 'tr[app-semester-row]',
  imports: [MatIcon,CommonModule],
  templateUrl: './semester-row-component.html',
  styleUrl: './semester-row-component.scss'
})
export class SemesterRowComponent {

  @Input() semesterName!: string;
  @Input() loads!: SemLoad | AnnuelLoad; // sem1, sem2, annuel
  @Input() isDisabled!: boolean;
  @Input() showVerifierBtn!: boolean;
  @Input() hideVerifierBtn!: boolean;
  @Input() btnText: string = 'Vérifier'; // Default button text

  @Input() mode: SemesterRowMode = 'teacher'; // default is teacher mode

  @Output() verify = new EventEmitter<void>();  ;


  onVerify() {
  this.verify.emit();
  }

}
