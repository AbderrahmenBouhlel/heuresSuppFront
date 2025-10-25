import { Component, input, Input } from '@angular/core';
import { ProcessStatusEnum } from '../../../shared/models/overtimeProcess.models';
import { statusSteps } from '../../../../teacher/data/uiStore/ProcessConfig';
import { computed } from '@angular/core';
import { LoadState } from '../../../shared/models/models';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
type Step = { 
  etat: string;
  humanReadable?: string;
  icon?: string ;
  visited?: boolean;
  current?: boolean;
};


@Component({
  selector: 'app-process-status-component',
  imports: [MatIcon,CommonModule],
  templateUrl: './process-status-component.html',
  styleUrl: './process-status-component.scss',
  standalone: true,
})
export class ProcessStatusComponent {
  currentProcessStatusVM = input<LoadState<ProcessStatusEnum>>({
    status: 'loading', // default status
  });

    readonly statusStepsWithState = computed<Step[]>(() => {
    const vm = this.currentProcessStatusVM();
    const currentEtat: ProcessStatusEnum|undefined =
      vm && vm.status === 'ready' ? vm.data : undefined;

    const currentIndex = currentEtat
      ? statusSteps.findIndex(s => s.etat === currentEtat)
      : -1;

    return statusSteps.map((step, index) => ({
      ...step,
      visited: currentIndex !== -1 && index < currentIndex,
      current: index === currentIndex,
    }));
  });

  isLastStep(step: { etat: string }) {
    return step.etat === statusSteps[statusSteps.length - 1].etat;
  }



}
