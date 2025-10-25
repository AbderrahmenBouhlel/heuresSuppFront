import { inject, Injectable } from "@angular/core";
import { CanDeactivate, CanDeactivateFn } from "@angular/router";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { StartYearStore } from "../../../../../admin/pages/StartNewYearPage/data/store/StartYearStore";
import { StartYearSharedLayout } from "../../../../../admin/pages/StartNewYearPage/ui/StartYearSharedLayout/start-year-shared-layout";



export const ClearStartYearStoreGuard: CanDeactivateFn<StartYearSharedLayout> = async (
    component: StartYearSharedLayout,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot
): Promise<boolean> => {
    const startYearStore = inject(StartYearStore);

    startYearStore.clearStore();
    console.log('ClearStartYearStoreGuard : Navigating away from /admin/nouvelle-annee-universitaire - clearing startYearStore store');
    return true;
};
