


import { computed, signal , Signal} from "@angular/core";
import { ReclamationStatusEnum, IReclamationData , IReclamationManagerSnapshot } from "../../../../../../../core/shared/models/reclamation.models";

export class ReclamationManager  {
    private _pendingReclamation = signal<IReclamationData | null>(null);
    private _history = signal<IReclamationData[]>([]);
    private _previousStateSnapshot: IReclamationManagerSnapshot | null = null;


     private constructor(pendingReclamation: IReclamationData | null, history: IReclamationData[]) {
        this._pendingReclamation.set(pendingReclamation);
        this._history.set(history);
    }


    // create a deep copy snapshot of the current state
    // create a deep copy snapshot of the current state from signals
    private _createSnapshot(): IReclamationManagerSnapshot {
        return {
            // Get the current signal values and deep clone them
            pendingReclamation: this._pendingReclamation() ? JSON.parse(JSON.stringify(this._pendingReclamation())) : null,
            history: JSON.parse(JSON.stringify(this._history()))
        };
    }


    
    /**
     * Static factory method to create a ReclamationManager instance from raw data.
     * This method handles data processing and object initialization.
     * @param rawReclamations - An array of all reclamation data for a teacher.
     * @returns A fully initialized ReclamationManager object.
     */
    public static create(rawReclamations: IReclamationData[]): ReclamationManager {
        const pendingReclamation = rawReclamations.find(
            (r) => r.status === ReclamationStatusEnum.PENDING
        );

        const history = rawReclamations
            .filter((r) => r.status !== ReclamationStatusEnum.PENDING)
            .sort((a, b) => {
                const dateA = a.handled_at ? new Date(a.handled_at).getTime() : 0;
                const dateB = b.handled_at ? new Date(b.handled_at).getTime() : 0;
                return dateB - dateA;
            });

        return new ReclamationManager(pendingReclamation || null, history);
    }


    // Public getters that expose read-only signals for the UI
    public get pendingReclamation$(): Signal<IReclamationData | null> {
        return this._pendingReclamation.asReadonly();
    }

    public get history$(): Signal<IReclamationData[]> {
        return this._history.asReadonly();
    }

    // A getter that uses a computed signal for derived state
    public get hasPendingReclamation$(): Signal<boolean> {
        return computed(() => this._pendingReclamation() !== null);
    }




    // optimistic update for the UI
    public handleReclamation(adminNote:string, newStatus:ReclamationStatusEnum.RESOLVED | ReclamationStatusEnum.REJECTED): void {
        const pendingReclamation = this._pendingReclamation()
        if (!pendingReclamation) {
            throw new Error("No pending reclamation to resolve.");
        }
        
        this._previousStateSnapshot = this._createSnapshot();
        // **Optimistic UI Update**: Update the signals immediately
        const resolvedReclamation: IReclamationData = {
            ...pendingReclamation,
            status: newStatus,
            handled_at: new Date(),
            message:adminNote ? adminNote: null
        };
        this._history.set([resolvedReclamation, ...this._history()]);
        this._pendingReclamation.set(null);

    }


    
    /**
     * rollback mecanism to go back back to latest snapshot
     */
    public rollback(): void {
        if (this._previousStateSnapshot) {
            this._pendingReclamation.set(this._previousStateSnapshot.pendingReclamation);
            this._history.set(this._previousStateSnapshot.history);
            this._previousStateSnapshot = null;
            console.warn("State rolled back to previous snapshot.");
        }
    }

    // the external method that will use handleReclamtion need also to use this rollback method in case of error

}