import { computed, signal, Signal } from "@angular/core";
import { OvertimeProcessSnapshot, ProcessStatusEnum } from "../../../../../../../core/shared/models/overtimeProcess.models";


/**
 * Manages the state and transitions of a single overtime process.
 * This class uses a signal-based state management with an optimistic update
 * and rollback pattern.
 */
export class OvertimeProcess {
    private _id = signal<string>(null!);
    private _currentStatus = signal<ProcessStatusEnum>(null!);
    private _academicYearId = signal<string>(null!);
    private _previousState: OvertimeProcessSnapshot | null;

    /**
     * A simple constructor to initialize the process.
     */
    constructor(processId: string, initialState: ProcessStatusEnum) {
        this._id.set(processId);
        this._currentStatus.set(initialState);
        this._previousState = null; // No previous state on creation
    }

    /**
     * Public getters to expose read-only signals for the UI.
     * This is a cleaner approach than a single combined computed signal.
     */
    public get id$(): Signal<string> {
        return this._id.asReadonly();
    }
    public get currentStatus$(): Signal<ProcessStatusEnum> {
        return this._currentStatus.asReadonly();
    }
    
    /**
     * A computed signal that combines the ID and the current status for easy
     * consumption by the UI.
     */
    public readonly overtimeProcess$ = computed(() => ({
        id: this._id(),
        currentStatus: this._currentStatus(),
        academicYearId: this._academicYearId()
    }));


    private createSnapshot(): OvertimeProcessSnapshot {
        return {
            id: this._id(),
            currentStatus: this._currentStatus(),
            academicYearId:this._academicYearId()
        };
    }

    // optimitic update for UI
    public async changeState(newState: ProcessStatusEnum): Promise<void> {
        // Step 1: Create a snapshot of the current state before the change.
        this._previousState = this.createSnapshot();

        // Step 2: **Optimistically update the signal.** This provides instant UI feedback.
        this._currentStatus.set(newState);
    }

    /**
     * Restores the state from the previous snapshot.
     */
    public rollback(): void {
        if (this._previousState) {
            this._currentStatus.set(this._previousState.currentStatus);
            this._previousState = null;
            console.warn(`Rolled back state of process ${this._id()} to ${this._currentStatus()}.`);
        }
    }


    // any external method that will use changeState it need to use the rollback mechanism in case of error 
}