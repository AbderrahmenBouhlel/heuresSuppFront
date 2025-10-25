import { Component, computed, effect, signal, untracked } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { CalenderSVGIconComponent } from '../../../../../core/ui/icons/calender-svgicon-component/calender-svgicon-component';
import { NgComponentOutlet } from '@angular/common';
import { StartYearProgressBar } from '../components/start-year-progress-bar/start-year-progress-bar';
import { StartYearStore } from '../../data/store/StartYearStore';
import { StartYearStep, validationResult } from '../../data/models/models';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'start-year-shared-layout',
  imports: [RouterModule, NgComponentOutlet, StartYearProgressBar, CommonModule],
  templateUrl: './start-year-shared-layout.html',
  styleUrl: './start-year-shared-layout.scss'
})
export class StartYearSharedLayout {


  isNextDisabled = signal<boolean>(false);

  constructor(
    private startYearStore: StartYearStore,
  ) {
    effect( async ()=>{
      const step = this.currentStep$();
      const currentStepData = step.dataToSend;

      await untracked(async ()=>{
        if (!step.validateData){
          this.isNextDisabled.set(false);
          return;
        };
        const isDataValid: validationResult = await step.validateData(currentStepData);
        if (isDataValid.valid) {
          this.isNextDisabled.set(false);
          return;
        }
        this.isNextDisabled.set(true);

      })
    })
   
  }

  CalenderIcon = CalenderSVGIconComponent;
  currentStep$ = computed<StartYearStep>(() => this.startYearStore.currentStep());


  isStoreInitializing$ = computed<boolean>(() => this.startYearStore.isStoreInitializing$()); 


  onNextClick() {
    this.startYearStore.goNextStep();
  }
  onPrecedentClick() {
    this.startYearStore.goPrevStep();
  }
  onCancelClick() {
    this.startYearStore.handleCancel();
  }


  // controller buttons states 
  canCliqkNext$ = computed<boolean>(() => {
    const step = this.currentStep$();
    return step.handleNext !== undefined;
  });
  canCliqkPrev$ = computed<boolean>(() => {
    const step = this.currentStep$();
    return step.handlePrev !== undefined;
  }); 
  canCliqkCancel$ = computed<boolean>(() => {
    const step = this.currentStep$();
    return step.handleCancel !== undefined;
  });


  

}
