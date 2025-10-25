

import { Component } from '@angular/core';
import { Input, Output , EventEmitter } from '@angular/core';
import { AnnuelLoad, SemLoad } from '../../../../../shared/models/teachingLoads.models';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-semester-card-component',
  imports: [MatIcon, CommonModule],
  templateUrl: './semester-card-component.html',
  styleUrl: './semester-card-component.scss'
})
export class SemesterCardComponent {

  @Input() semesterName!: string;
  @Input() loads!: SemLoad | AnnuelLoad; // sem1, sem2, annuel
  @Input() isDisabled!: boolean;
  @Input() showVerifierBtn!: boolean;
  @Input() hideVerifierBtn!: boolean;
  @Output() verify = new EventEmitter<void>();  ;
  @Input() btnText: string = 'Vérifier'; // Default button text

  @Input() mode: 'teacher' | 'admin' = 'teacher'; // default is teacher mode


  onVerify() {
    this.verify.emit();
  }

}
