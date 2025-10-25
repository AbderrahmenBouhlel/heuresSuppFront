
import { computed, signal , Signal} from "@angular/core";
import { SemLoad , TeachingLoadsSnapshot,C_COEFFICIENT,TP_COEFFICIENT, SemCode, AnnuelLoad, CourseLoad } from  "../../../../../../../core/shared/models/teachingLoads.models";

import { TeachingLoadChange } from "../../../../../../../core/shared/models/teachingLoads.models";


export class TeachingLoads {
    private _sem1 = signal<SemLoad>(null!);
    private _sem2 = signal<SemLoad>(null!);
    private _annuel = signal<AnnuelLoad>(null!);
    private _previousStateSnapshot: TeachingLoadsSnapshot | null = null;

    constructor(sem1: SemLoad, sem2: SemLoad, annuel: AnnuelLoad) {
        this._sem1.set(sem1);
        this._sem2.set(sem2);
        this._annuel.set(annuel);
    }


    // create a deep copy snapshot of the current state
      // ... (Your snapshot and rollback logic)
    private _createSnapshot(): TeachingLoadsSnapshot {
        // Take a snapshot of the current signal values
        return {
            sem1: JSON.parse(JSON.stringify(this._sem1())),
            sem2: JSON.parse(JSON.stringify(this._sem2())),
            annuel: JSON.parse(JSON.stringify(this._annuel()))
        };
    }




    // getters
    // Public getters that expose the signals for the UI to consume
    public get sem1$(): Signal<SemLoad> {
        return this._sem1.asReadonly();
    }
    public get sem2$(): Signal<SemLoad> {
        return this._sem2.asReadonly();
    }
    public get annuel$(): Signal<AnnuelLoad> {
        return this._annuel.asReadonly();
    }

    public teachingLoads$ = computed<TeachingLoadsSnapshot>(() => {
        return {
            sem1: this._sem1(),
            sem2: this._sem2(),
            annuel :this._annuel()
        }
    })

    // You can also create computed signals for derived state
    public get totalTDEquiv$(): Signal<number> {
        return computed(() => {
            return (this.sem1$().sommeTDEquiv + this.sem2$().sommeTDEquiv) / 2;
        });
    }

    // Update logic to use signals
    private _calculateAnnuel(): void {
        // Get the current values from the signals
        const sem1Value = this._sem1();
        const sem2Value = this._sem2();
        
        // Create a new AnnualLoad object with updated values
        const newAnnuel: AnnuelLoad = {
            C: { assigned: (sem1Value["C"].assigned + sem2Value["C"].assigned)/2 },
            TD: { assigned: (sem1Value["TD"].assigned + sem2Value["TD"].assigned)/2 },
            TP: { assigned: (sem1Value["TP"].assigned + sem2Value["TP"].assigned)/2},
            sommeTDEquiv: (sem1Value.sommeTDEquiv + sem2Value.sommeTDEquiv)/2,
        };
        
        // Set the new value of the signal
        this._annuel.set(newAnnuel);
    }
    private _calculateSemTDEquiv(sem: SemCode): number {
        const semValue = sem === 'sem1' ? this._sem1() : this._sem2();
        return (semValue["C"].assigned * C_COEFFICIENT) + semValue["TD"].assigned + (semValue["TP"].assigned * TP_COEFFICIENT);
    }

    
    private updateSemLoad(courseChange: TeachingLoadChange):void {
        const {semester ,courseType,loadId ,newValue} = courseChange;
        const semToUpdate : SemLoad = semester === 'sem1' ? this._sem1() : this._sem2();
        const courseToUpdate : CourseLoad = semToUpdate[courseType];

        if (courseToUpdate.id !== loadId) throw new Error(`Course ID mismatch: expected ${loadId}, found ${courseToUpdate.id}`);

        const newSemLoad : SemLoad = JSON.parse(JSON.stringify(semToUpdate)); // Deep copy
        newSemLoad[courseType] = { ...courseToUpdate, assigned: newValue };
        newSemLoad.sommeTDEquiv = this._calculateSemTDEquiv(semester);

        // Update the correct signal
        if (semester === 'sem1') {
            this._sem1.set(newSemLoad);
        } else {
            this._sem2.set(newSemLoad);
        }
        this._calculateAnnuel(); // Update the annual signal
    }

    // optimistic update for the UI
    public async batchUpdate(courseChangeobjects: TeachingLoadChange[]) {
        this._previousStateSnapshot = this._createSnapshot();
        for (const change of courseChangeobjects) {
            this.updateSemLoad(change);
        }
    }


    // rollback to the previous state in case of error
    public rollback(): void {
        if (this._previousStateSnapshot) {
            // Restore all properties from the snapshot in one step
            this._sem1.set(JSON.parse(JSON.stringify(this._previousStateSnapshot.sem1)));
            this._sem2.set(JSON.parse(JSON.stringify(this._previousStateSnapshot.sem2)));
            this._annuel.set(JSON.parse(JSON.stringify(this._previousStateSnapshot.annuel)));
            this._previousStateSnapshot = null;
            console.warn("State rolled back to previous snapshot.");
        }
    }


    // if external method uses batchUpdate it needs also to use this rollback method in case of error


}