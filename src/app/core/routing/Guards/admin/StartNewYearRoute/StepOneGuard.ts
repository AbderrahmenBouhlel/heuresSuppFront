import { inject, Injectable } from "@angular/core";
import { CanActivate, CanActivateFn, Router, UrlTree} from "@angular/router";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { StartYearStore } from "../../../../../admin/pages/StartNewYearPage/data/store/StartYearStore";
import { StartYearStatusEnum } from "../../../../../admin/pages/StartNewYearPage/data/models/models";

export const StepOneGuard: CanActivateFn = async (route, state): Promise<boolean | UrlTree> => {
  const router = inject(Router);
  const startYearStore = inject(StartYearStore);

  const currentStep = startYearStore.currentStep() ;

  const targetRoute = state.url;
  if (currentStep.route !== targetRoute) {
    return router.parseUrl(currentStep.route);
  }
  return true;
};