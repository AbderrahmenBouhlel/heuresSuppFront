
import { computed, Inject, Injectable } from "@angular/core";
import { signal } from "@angular/core";
import { AcademicYear } from "../models/models";
import { InjectionToken } from "@angular/core";
import { AcademicYearPort } from "../port/AcademicYearPort";

export const ACADEMIC_YEAR_PORT = new InjectionToken<AcademicYearPort>(
  'ACADEMIC_YEAR_PORT'
);

@Injectable({
    providedIn: 'root'
})
export class AcademicYearStore {
    private yearsState = signal<AcademicYear[]>([]);
    private loading = false;

    constructor(
        @Inject(ACADEMIC_YEAR_PORT) private academicYearAdapter: AcademicYearPort
    ) {}


 
    readonly years = computed<AcademicYear[]>(() => {
        return this.yearsState();
    });



    /* handle dealing with academic years*/
    public async loadOnce(n: number = 5):Promise<void> {
        if (this.loading || this.yearsState().length > 0) return;
        this.loading = true;
        try{
            const list = await this.academicYearAdapter.getLastNAcademicYear(n);
            this.yearsState.set(list);
        } catch (e :any) {
            console.error("Failed to load academic years:", e);
            this.yearsState.set([]);
            // an error can happen when fetching academic years
            throw e; // Re-throw the error to be handled by the caller
        }finally {
            this.loading = false;
        }
        
    }

    public initialize(array: AcademicYear[]) {
        this.yearsState.set(array);
    }

    async refresh(n: number = 5) {
        this.yearsState.set([]);
        await this.loadOnce(n);
    }

}