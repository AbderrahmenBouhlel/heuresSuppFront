import { Inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from "@angular/router";
import { START_NEW_YEAR_PORT, StartYearStore } from "../../../../../admin/pages/StartNewYearPage/data/store/StartYearStore";
import { EMPTY } from "rxjs";
import { StartNewYearPort } from "../../../../../admin/pages/StartNewYearPage/data/port/StartNewYearPort";
import { ExcelAdapterMetadata } from "../../../../../admin/pages/StartNewYearPage/data/models/step2.models";






@Injectable()

export class AdminStartYearResolver implements Resolve<void>  {


    constructor(
        @Inject(START_NEW_YEAR_PORT) private adapter: StartNewYearPort,
        private adminStartYearStore: StartYearStore,
        private router: Router
    ){}



    // a blocking reolver that fetcher all metadata needed for the start new year process
    async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<void> {
        console.log('AdminStartYearResolver: Resolving data for /admin/nouvelle-annee-universitaire route');

        this.adminStartYearStore.setIsStoreInitializing(true);
        this.adapter.getExcelAdapterMetadata()
        .then((excelMetaData: ExcelAdapterMetadata) => {
            this.adminStartYearStore.initStore({
                excelAdapterMetadata: excelMetaData
            });
        })
        .catch((error) => {
            console.error('Error fetching Excel adapter metadata:', error);
            this.router.navigate(['/error'], { queryParams: { message: 'Failed to load start year data.' } });
        })
        .finally(() => {
            this.adminStartYearStore.setIsStoreInitializing(false);
        });
    }
}