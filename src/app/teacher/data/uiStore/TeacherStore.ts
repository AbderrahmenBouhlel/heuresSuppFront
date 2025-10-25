import { computed, effect, EffectRef, Inject, InjectionToken, OnDestroy, OnInit, Signal, signal } from "@angular/core";
import { untracked , Injectable } from "@angular/core";
import { AcademicYear } from "../../../core/shared/academicYears/models/models";

import { IReclamationDetails } from "../../../core/shared/models/reclamation.models";
import { TeacherYearData } from "../domain/TeacherYearData";
import { AcademicYearUiStore } from "../../../core/shared/academicYears/uiStore/AcademicYearUiStore";
import { TeacherPort } from "../ports/TeacherPort";
import { LoadState } from "../../../core/shared/models/models";
import { TeacherFullProfile } from "../../../core/shared/models/Teacher.models";

import { BaseResettableStore } from "../../../core/shared/stores/BaseResettableStore";
import { StoreRegistry } from "../../../core/shared/stores/StoreRegistry";
import { OvertimeProcessSnapshot } from "../../../core/shared/models/overtimeProcess.models";


export const TEACHER_PORT= new InjectionToken<TeacherPort>('TEACHER_PORT'); 


export interface TeacherStoreInput {
    teacherData: TeacherFullProfile;
    years: AcademicYear[];
}

// teacherStore conforms to a global, reusable, resettable store contract
@Injectable({
    providedIn:'root'
})
export class TeacherStore extends BaseResettableStore<TeacherStoreInput>{
    private currentYearData = signal<LoadState<TeacherYearData>>({status:'loading'});
    private teacherYearsData: Map<string, LoadState<TeacherYearData>> = new Map<string, LoadState<TeacherYearData>>();
    public academicYearStore: AcademicYearUiStore;
    public teacherData = signal<TeacherFullProfile|null>(null) ;

    public yearChnageListner : EffectRef ;

    constructor( @Inject(TEACHER_PORT) private teacherAdapter: TeacherPort , private storeRegistry: StoreRegistry) {
        super()
        this.storeRegistry.register(this);
        this.academicYearStore = new AcademicYearUiStore();
       
        this.yearChnageListner = effect(()=>{
            const id = this.academicYearStore.selectedId();
            untracked(()=> {
                if (id) this.loadOnce(id);
            });
        });
    }

    public doInit(teacherStoreInput:TeacherStoreInput){
        let {teacherData, years} = teacherStoreInput;
        this.teacherData.set(teacherData);
        let activeYears = teacherData.profile.activeYears ? teacherData.profile.activeYears  : []
        this.academicYearStore.initStore(years,activeYears,null,false)
    }

    public doClear(){
        console.log('clearing from teacher store');
        this.currentYearData.set({status:'loading'});
        this.teacherData.set(null);
        this.teacherYearsData.clear();
        this.academicYearStore.clearStore();
    }
    
    
    /*------------------------------------------------------------------------------------- handle dealing with teacherInfo  ---------------------------------------------------------------------------------------------------------------*/
    readonly teacherInfo = computed(() => this.teacherData());

    /*------------------------------------------------------------------------------------ handle dealing with TeacherYearData ---------------------------------------------------------------------------------*/ 
    readonly yearDataVM = computed(() => this.currentYearData()); // ✅ Signal<LoadState<TeacherYearData>>

    async loadOnce(yearId:string) :Promise<void>{
        let cached : LoadState<TeacherYearData> | undefined = this.teacherYearsData.get(yearId);
        if (!cached || cached.status !== 'ready') {
            this.currentYearData.set({status:'loading'});
            let newState: LoadState<TeacherYearData>;
            try {
                const apiData = await this.teacherAdapter.getTeacherAcademicYearData(yearId);
                newState = {status:'ready' as const, data: TeacherYearData.fromApi(apiData)};
            } catch (err : any) {
                newState = { status: 'error', message: err?.message ?? 'Chargement impossible.' };
            }
            this.teacherYearsData.set(yearId, newState);
            this.currentYearData.set(newState); // can cause a probleme if the are race condition but should be rare

        }
        else this.currentYearData.set(cached);

    }

    async refresh(yearId: string): Promise<void> {
        // cancel nothing; just re-run fetch. UI shows loading for the section.
        // (If you later add AbortController, you can actually cancel.)
        this.teacherYearsData.delete(yearId);
        this.currentYearData.set({ status: 'loading' });
        return this.loadOnce(yearId);
    }




    /*----------------------------------------------------------------------------------handle overtime process verifcation/reclmation part    -----------------------------------------------------------------*/
    public async submitVerification(): Promise<void> {
        const state = this.currentYearData();
        if (!state || state.status !== "ready") {
            console.warn("Cannot submit verification in current state:", state.status);
            throw new Error("Cannot submit verification in current state");
        } 
        const model = state.data;
        const yearId = this.academicYearStore.selectedId()!;
        if (!model.overtimeProcessId) {
            console.warn("No overtime process ID available for verification submission.");
            throw new Error("No overtime process ID available for verification submission.");
        }
        try{
            this.currentYearData.set({status:'loading'})
            model.verifyAnnuelAndSubmit();
            const newOvertimeProcess: OvertimeProcessSnapshot = await this.teacherAdapter.verifyTeacherOvertimeProcess(model.overtimeProcessId);
            model.setCurrentOvertimeState(newOvertimeProcess.currentStatus);
            const updated: LoadState<TeacherYearData> = {
                status: 'ready',
                data: TeacherYearData.fromApi(model),
            };
            this.currentYearData.set(updated);
            this.teacherYearsData.set(yearId, updated);
        } catch(error) {
            model.rolleBackVerification?.();
            const rolledBack: LoadState<TeacherYearData> = {
                status: 'ready',
                data: TeacherYearData.fromApi(model),
            };

            this.currentYearData.set(rolledBack);
            this.teacherYearsData.set(yearId, rolledBack);
            throw error;
        }
    }
    public async submitReclamation(data : IReclamationDetails):  Promise<void> {
        const state = this.currentYearData();
        if (!state || state.status !== 'ready') {
            console.warn('Cannot submit reclamation in current state:', state?.status);
            throw new Error('Cannot submit reclamation in current state');
        }
        const model = state.data;
        if (!model.canReclaim()) {
            console.warn('Cannot submit reclamation in current process status:', model.getProcessStatus?.());
            throw new Error('Cannot submit reclamation in current state');
        }

        if (!model.overtimeProcessId) {
            console.warn('No overtime process ID available for reclamation submission.');
            throw new Error('No overtime process ID available for reclamation submission.');
        }
        const yearId = this.academicYearStore.selectedId()!;
        try{
            this.currentYearData.set({status:'loading'})
            const newProcessStatus :OvertimeProcessSnapshot = await this.teacherAdapter.reclaimTeacherOvertimeProcess(
                model.overtimeProcessId,
                data
            );
            model.setCurrentOvertimeState(newProcessStatus.currentStatus);

            const updated: LoadState<TeacherYearData> = {
                status: 'ready',
                data: TeacherYearData.fromApi(model),
            };
            
            this.currentYearData.set(updated);
            this.teacherYearsData.set(yearId, updated);
        } catch(error) {
            model.rolleBackVerification?.();
            const rolledBack: LoadState<TeacherYearData> = {
                status: 'ready',
                data: TeacherYearData.fromApi(model),
            };

            this.currentYearData.set(rolledBack);
            this.teacherYearsData.set(yearId, rolledBack);
            throw error;
        }

    }




    /*----------------------------------------------------------------------------------------- handle academic year  ------------------------------------------------------------------------------*/
    readonly yearsVM = computed<AcademicYear[]>(() => {
        return this.academicYearStore.years();
        
    });
            
    /**
     * Selects a year by object or by ID.
     */
    public async select(year: AcademicYear | null) {
        this.academicYearStore.select(year);
    }

    public async selectById(id: string|null) {
        this.academicYearStore.selectById(id);
    }
    setActiveYears(ids: string[]) {
        this.academicYearStore.setActiveYears(ids)
    }


    public getSelectedYear: Signal<AcademicYear | null> = computed(() => {
        return this.academicYearStore.getSelectedYear();
    });

    public getSelectedYearId: Signal<string | null> = computed(() => {
        return this.academicYearStore.selectedId();
    });
    
   
    getActiveYears = computed<string[]>(() => {
        return this.academicYearStore.getActiveYears()
    });


}