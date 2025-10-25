
import { computed } from "@angular/core";
import { Signal, signal } from "@angular/core";
import { AcademicYear } from "../models/models";

export class AcademicYearUiStore {
    public selectedId = signal<string | null>(null);
    private activeYearsIds = signal<string[]>([]); // ids of active years for the current user
    public years = signal<AcademicYear[]>([]);

    constructor() {}

    /**
     * Selects a year by object or by ID.
     */
    public select(year: AcademicYear | null) {
        this.selectedId.set(year?.id ?? null);
    }

    public selectById(id: string|null) :boolean{
        if (id === null) {
            this.selectedId.set(null);
            return false;
        }
        else if(!this.activeYearsIds().includes(id)){
            console.error("Attempted to select a year that is not active for the user:", id);
            return false;
        }
        this.selectedId.set(id);
        return true;
    }

    // The following getters are fine as they are
    public getSelectedYear: Signal<AcademicYear | null> = computed(() => {
        const id = this.selectedId();
        const yearsState = this.years();
        if (id) {
            return yearsState.find(y => y.id === id) ?? null;
        }
        return null;
    });


    // Removed duplicate implementation of getDefaultSelectedYearId
    getDefaultSelectedYearId(): string {
        // active years are guaranteed to exist thanks to resolver
        const years = this.years().filter(y => this.activeYearsIds().includes(y.id));

        // Prefer the current year
        const currentYear = years.find(y => y.is_current);
        if (currentYear) return currentYear.id;

        // Otherwise fallback to the latest active (non-empty so index [0] is safe)
        return years.sort(
            (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        )[0].id;
    }

    getDefaultSelectedYearIdInit(years:AcademicYear[], activeYears:string[]): string {
        // active years are guaranteed to exist thanks to resolver
        const yearss = years.filter(y => activeYears.includes(y.id));

        // Prefer the current year
        const currentYear = yearss.find(y => y.is_current);
        if (currentYear) return currentYear.id;

        // Otherwise fallback to the latest active (non-empty so index [0] is safe)
        return yearss.sort(
            (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        )[0].id;
    }


    setActiveYears(ids: string[]) {
        this.activeYearsIds.set(ids);
    }
    getActiveYears = computed(() => {
        return this.activeYearsIds();
    });
    



    initStore( years :AcademicYear[], activeYearIds: string[], defaultYearId: string | null = null, allActive: boolean): void {
        this.years.set(years);
        const activeIds = allActive 
            ? this.years().map(y => y.id) 
            : activeYearIds;

        this.setActiveYears(activeIds);

        const effectiveDefaultId = defaultYearId ?? this.getDefaultSelectedYearIdInit(years,activeIds);

        if (!effectiveDefaultId || !activeIds.includes(effectiveDefaultId)) {
            throw new Error("user is not active in this year");
        }
        this.selectById(effectiveDefaultId);
    }


    clearStore(){
        this.selectById(null);
        this.years.set([]);
        this.activeYearsIds.set([]);
    }

}