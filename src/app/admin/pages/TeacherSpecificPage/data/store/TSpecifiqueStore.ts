import { computed, effect, Injectable, signal, untracked ,Signal, inject, EffectRef, runInInjectionContext, Injector} from "@angular/core";
import { LoadState } from "../../../../../core/shared/models/models";
import { TYearData } from "../domain/TYearData";
import { InjectionToken } from "@angular/core";
import { TSpecifiquePort } from "../port/tspecifique.port";
import { Inject } from "@angular/core";
import { IReclamationData , ReclAcceptance } from "../../../../../core/shared/models/reclamation.models";
import { TeachingLoadChange ,TeachingLoadsSnapshot} from "../../../../../core/shared/models/teachingLoads.models";
import { ProcessStatusEnum } from "../../../../../core/shared/models/overtimeProcess.models";
import { AcademicYearUiStore } from "../../../../../core/shared/academicYears/uiStore/AcademicYearUiStore";
import { BaseResettableStore } from "../../../../../core/shared/stores/BaseResettableStore";
import { StoreRegistry } from "../../../../../core/shared/stores/StoreRegistry";
import { AcademicYear } from "../../../../../core/shared/academicYears/models/models";
import { TeacherFullProfile } from "../../../../../core/shared/models/Teacher.models";
import { ITeacherHistory } from "../models/models";
import { TeacherInfoStore } from "./TeacherInfoStore";
import { YearDataStore } from "./yearDataStore";
import { AdminNavigationService } from "../../../../uiServices/AdminNavigationService";
export const TEACHER_SPECIFIC_PORT= new InjectionToken<TSpecifiquePort>('TEACHER_SPECIFIC_PORT'); 

export type TSpecifiqueInput = {
    years:AcademicYear[],
    teacherInfo:TeacherFullProfile,
    defaultYearId:string|null
}


@Injectable({
    providedIn:"root"
})
export class TSpecifiqueStore extends BaseResettableStore<TSpecifiqueInput>{
    teacherInfoStore = inject(TeacherInfoStore);
    yearDataStore = inject(YearDataStore);
    private teacherHistory$ = signal<LoadState<ITeacherHistory[]>>({status:'loading'});
    public academicYearStore: AcademicYearUiStore;

    private selectedYearChangeEff :EffectRef|null = null;
    private teacherInfoChangeEff :EffectRef|null = null;

    constructor(
        @Inject(TEACHER_SPECIFIC_PORT) private adapter: TSpecifiquePort,
        private adminNavService: AdminNavigationService,
        private storeRegistry: StoreRegistry,
        // injceto is the one who holds the inejction context of the current component 
        // the injection context have all the providers of the component and registerEffect function that will be used by the effect
        // the effect function used the global CURRENT_INJECTION_CONTEXT that is set by runInInjectionContext to use its registerEffect function
        private injector:Injector
    ){
        super()
        this.storeRegistry.register(this);
        this.academicYearStore = new AcademicYearUiStore();
    }


    readonly storeIsLoading = computed<boolean>(() => {
        return this.isInitialized() === false 
    });


    // init can throw error in intilization it wiill capted by the resolver and dealed with precissly 
    protected doInit(input : TSpecifiqueInput): void { 
        let {years, teacherInfo, defaultYearId} = input;
        this.teacherInfoStore.initStore({teacherInfo});
        this.yearDataStore.initStore()
        
        let activeYears = teacherInfo.profile.activeYears ? teacherInfo.profile.activeYears  : []
        this.academicYearStore.initStore(years,activeYears,defaultYearId,false) // this can throw error if default id is out of range 


        // TSpecifiqueStore will listen for year changing and load data for that year
        // this effect will be initialized only once when store is initilized
        // it will be destroyed when store is cleared

        runInInjectionContext(this.injector, ()=>{
            this.selectedYearChangeEff  = effect(async () => {
                let teacherInfoVM = this.teacherInfoStore.teacherInfoVM();
                if (teacherInfoVM.status != 'ready'){
                    return
                }
                const selectedYearID= this.academicYearStore.selectedId();
                const teacherId  = teacherInfoVM.data.profile.teacherId
                if (!teacherId || !selectedYearID) {
                    console.log("TSpecifiqueStore missing teacherId or selectedYearID, skipping load.");
                    return;
                }
                await untracked(() => this.loadYearData(selectedYearID, teacherId));
            });

        // lsten when teahcerinfo laods it will fetch history
            this.teacherInfoChangeEff =  effect(async () => {
                let teacherInfoVM = this.teacherInfoStore.teacherInfoVM();
                if (teacherInfoVM.status != 'ready'){
                    return
                }
                const teacherID = teacherInfoVM.data.profile.teacherId;
                await untracked(()=> this.loadTeacherHistory(teacherID))
            })
        });
    }
        

    protected doClear():void{
        this.teacherInfoStore.clearStore();
        this.yearDataStore.clearStore();
        this.academicYearStore.clearStore();

        // destoy all effect when store is cleared
        this.selectedYearChangeEff?.destroy();
        this.selectedYearChangeEff = null;
        this.teacherInfoChangeEff?.destroy();
        this.teacherInfoChangeEff = null;
    }

    /*----------------------------------- loads yearData for store-------------------------------------*/
    // handle fetching teacher history
    public async loadTeacherHistory(teacherId: string): Promise<void> {
        try {
            this.teacherHistory$.set({status:'loading'});
            const history = await this.adapter.getTeacherHistory(teacherId);
            this.teacherHistory$.set({status:'ready', data: history});
        } catch (error) {
            console.error("Failed to load teacher history:", error);
            this.teacherHistory$.set({ status: 'error', message: 'Failed to load teacher history' });
        }
    }

    // handle fetching an year data related to a teacher
    public async loadYearData(academicYearId: string , teacherId: string):Promise<void>{
        try {
            await this.yearDataStore.loadYearData(academicYearId,teacherId, this.adapter)
        } catch (error){
            console.log("error loading year Data", error)
        }
    }




    /*----------------------------------- teacher info related VMs-------------------------------------*/
    readonly teacherInfoVM: Signal<LoadState<TeacherFullProfile>> = this.teacherInfoStore.teacherInfoVM;

    /*----------------------------------- yearData related VMs-------------------------------------*/
    readonly yearDataVM : Signal<LoadState<TYearData>> = this.yearDataStore.yearDataVM;
    readonly overtimeProcessVM : Signal<LoadState<ProcessStatusEnum>> = this.yearDataStore.overtimeProcessVM;
    readonly teachingLoadsVM : Signal<LoadState<TeachingLoadsSnapshot>> = this.yearDataStore.teachingLoadsVM;
    readonly pendingReclamationVM : Signal<LoadState<IReclamationData | null>> = this.yearDataStore.pendingReclamationVM;
    readonly reclamationHistoryVM : Signal<LoadState<IReclamationData[]>> = this.yearDataStore.reclamationHistoryVM;

    /*----------------------------------- teacher history related VMs-------------------------------------*/
    readonly teacherHistoryVM = this.teacherHistory$.asReadonly();
    /*----------------------------------- yearData related actions-------------------------------------*/
    public async acceptCurrentYearReclamation (changes :TeachingLoadChange[] , adminNote:ReclAcceptance , teacherNotificationMessage:string): Promise<void>{
        return this.yearDataStore.acceptCurrentYearReclamation(changes, adminNote, teacherNotificationMessage , this.adapter);
    }
    public async declinePendingReclamation (adminNote?: string): Promise<void>{
        return this.yearDataStore.declinePendingReclamation(this.adapter, adminNote);
    }

    /*------------------------------------- academic year handling ----------------------------------------------------*/
    readonly yearsVM = computed<AcademicYear[]>(() => {
        return this.academicYearStore.years();
        
    });
        
    /**
     * Selects a year by object or by ID.
     */
    public select(year: AcademicYear | null) {
        this.academicYearStore.select(year);
        if (year === null) return 
        this.adminNavService.goToSameRouteWithParams({ yearId: year.id }); 
    }

    public selectById(id: string|null): boolean {
        const isSuccess = this.academicYearStore.selectById(id);
        if (isSuccess) this.adminNavService.goToSameRouteWithParams({ yearId: id });
        return isSuccess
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