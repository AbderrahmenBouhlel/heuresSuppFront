import { inject } from "@angular/core";
import {CanActivateFn, Router, UrlTree} from "@angular/router";
import { StartYearStore } from "../../../../../admin/pages/StartNewYearPage/data/store/StartYearStore";
import { StartYearStatusEnum } from "../../../../../admin/pages/StartNewYearPage/data/models/models";

export const StepThreeGuard: CanActivateFn = async (route, state): Promise<boolean | UrlTree> => {
  const router = inject(Router);
  const startYearStore = inject(StartYearStore);

  const currentStep = startYearStore.currentStep() ;
  if (currentStep.id === StartYearStatusEnum.NOTIFY_TEACHERS) {
    return true;
  }
  else {
    return router.createUrlTree([currentStep.route]);
  }
};