import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeachingLoadsSnapshot } from '../../../../../../core/shared/models/teachingLoads.models';
import { LoadState } from '../../../../../../core/shared/models/models';
import { SemesterRowComponent } from '../../../../../../core/ui/components/chargeHoraire/desktop/semester-row-component/semester-row-component';
import { SemesterCardComponent } from '../../../../../../core/ui/components/chargeHoraire/mobile/semester-card-component/semester-card-component';
import { MatIcon } from '@angular/material/icon';
@Component({
  selector: 'app-teaching-summary-component',
  imports: [CommonModule,MatIcon
    ,SemesterRowComponent,SemesterCardComponent
  ],
  templateUrl: './teaching-summary-component.html',
  styleUrl: './teaching-summary-component.scss'
})


export class TeachingSummaryComponent {
  currentProcessStatusVM = input<LoadState<TeachingLoadsSnapshot>>({
    status: 'loading', // default status
  });


}
