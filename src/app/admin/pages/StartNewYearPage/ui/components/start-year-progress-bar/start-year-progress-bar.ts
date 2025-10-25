import { Component, computed } from '@angular/core';
import { StartYearStore } from '../../../data/store/StartYearStore';
import { StartYearStatusEnum, StartYearStep } from '../../../data/models/models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-start-year-progress-bar',
  imports: [CommonModule],
  templateUrl: './start-year-progress-bar.html',
  styleUrl: './start-year-progress-bar.scss'
})
export class StartYearProgressBar {


  constructor(
    private startYearStore: StartYearStore
  ) { }



  currentStep  = computed<StartYearStatusEnum>(()=>{
    const step:StartYearStep = this.startYearStore.currentStep();
    return step.id;
  })

  get allSteps(): StartYearStep[] {
    return Object.values(this.startYearStore.stepsAsArray).slice(0, 3); // Exclude COMPLETED step
  }


  currentProgressPercentage$ = computed<number>(() => {
    let currentStep: StartYearStep = this.startYearStore.currentStep();
    const isNotifyStepFinished = this.startYearStore.notifyTeacher$().isFinshed;
    return isNotifyStepFinished? 100 : ((currentStep.id  - 1)  / this.allSteps.length) * 100;
  });


  isStoreInitializing$ = computed<boolean>(() => this.startYearStore.isStoreInitializing$()); 


}
