import { signal , computed, Injectable } from "@angular/core";
import { LoadState } from "../../../../../core/shared/models/models";
import { IReclamationData,NotificationMessagesGenerator, NotifRejectWith, NotifRejectWithout, ReclamationMessagesGenerator, ReclRejectWith, ReclRejectWithout } from "../../../../../core/shared/models/reclamation.models";

import { TeachingLoadsSnapshot } from "../../../../../core/shared/models/teachingLoads.models";
import { ProcessStatusEnum } from "../../../../../core/shared/models/overtimeProcess.models";
import { BaseResettableStore } from "../../../../../core/shared/stores/BaseResettableStore";
import { TYearData } from "../domain/TYearData";
import { TSpecifiquePort } from "../port/tspecifique.port";
import { TeachingLoadChange } from "../../../../../core/shared/models/teachingLoads.models";
import { ReclAcceptance } from "../../../../../core/shared/models/reclamation.models";
import { ITeacherAnnualReport } from "../models/models";
import { fromTeachingLoadChangeToDTO } from "../helpers/teachingLoads.helpers";





@Injectable({
    providedIn:"root"
})
export class YearDataStore extends BaseResettableStore<void> {
    private currentYearData = signal<LoadState<TYearData>>({status:'loading'});
    private teacherYearsData: Map<string, LoadState<TYearData>> = new Map<string, LoadState<TYearData>>();

    constructor(){
        super();
    }

    protected doInit(): void {
        this.currentYearData.set({ status: "idle" });
        this.teacherYearsData.clear();
    }
    protected doClear():void{
        this.currentYearData.set({ status: "idle" });
        this.teacherYearsData.clear();
    }


    /*----------------------------------- handle loading year data -------------------------------------*/
    public async loadYearData(academicYearId: string , teacherId: string , adapter:TSpecifiquePort):Promise<void>{
        // if we have cached data for this year , use it
        if (this.teacherYearsData.has(academicYearId)){
            const cachedData = this.teacherYearsData.get(academicYearId);
            if (cachedData){
                this.currentYearData.set(cachedData);
                return;
            }
        }
        this.currentYearData.set({status:'loading'});
        try {
            const yearlyData: ITeacherAnnualReport = await adapter.getTeacherAnnuelReport(teacherId , academicYearId);
            const domainData : TYearData = TYearData.create(yearlyData);

            this.currentYearData.set({status:'ready', data: domainData});

            this.teacherYearsData.set(academicYearId, {status:'ready', data: domainData});

            return;

        }catch (error){
            this.currentYearData.set({status:'error', message: 'Failed to load year data'});
            throw error;
        }
    }
    

    /*----------------------------------- yearData related VMs-------------------------------------*/
    readonly yearDataVM = this.currentYearData.asReadonly();

    readonly overtimeProcessVM = computed<LoadState<ProcessStatusEnum>>(()=>{
        const current = this.currentYearData();
        if (current.status === "loading" || current.status === "idle"){
            return {status:'loading'};
        }
        if (current.status === "error"){
            return {status:'error', message: current.message || 'Error loading overtime process status'};
        }
        const overtimeProcess = current.data.overtimeProcess$();
        return {status:'ready', data: overtimeProcess().currentStatus};
    })

    readonly teachingLoadsVM = computed<LoadState<TeachingLoadsSnapshot>>(()=>{
        const current = this.currentYearData();
         if (current.status === "loading" || current.status === "idle"){
            return {status:'loading'};
        }
        if (current.status === "error"){
            return {status:'error', message: current.message || 'Error loading overtime process status'};
        }

        const teachingLoads = current.data.teachingLoads$();
        return {status:'ready', data: teachingLoads};
    })

    readonly pendingReclamationVM = computed<LoadState<IReclamationData | null>>(()=>{
        const current = this.currentYearData();
        if (current.status === "loading" || current.status === "idle"){
            return {status:'loading'};
        }
        if (current.status === "error"){
            return {status:'error', message: current.message || 'Error loading overtime process status'};
        }
        const pendingReclamation = current.data.pendingReclamation$();
        return {status:'ready', data: pendingReclamation};
    })

    readonly reclamationHistoryVM = computed<LoadState<IReclamationData[]>>(()=>{
        const current = this.currentYearData();
        if (current.status === "loading" || current.status === "idle"){
            return {status:'loading'};
        }
        if (current.status === "error"){
            return {status:'error', message: current.message || 'Error loading overtime process status'};
        }
        const history = current.data.reclamationHistory$();
        return {status:'ready', data: history};
    })






    /*----------------------------------- yearData related actions-------------------------------------*/
    public async acceptCurrentYearReclamation(changes :TeachingLoadChange[] , adminNote:ReclAcceptance , teacherNotificationMessage:string , adapter: TSpecifiquePort): Promise<void>{
        const currentYearDataVM = this.currentYearData();
        if (currentYearDataVM.status !== "ready"){
            console.warn("Cannot change teaching loads, current year data not ready.");
            return;
        }
        const currentYearData: TYearData = currentYearDataVM.data;

        try{
            const pending = currentYearData.pendingReclamation$();
            if (!pending) throw new Error("No pending reclamation");
            currentYearData.acceptPendingReclmation(changes , adminNote);

            const chnagesDTO = fromTeachingLoadChangeToDTO(changes);
            await adapter.acceptReclamation(pending.id, chnagesDTO, adminNote, teacherNotificationMessage);
        } catch(error){
            console.error("Failed to accept reclamation:", error);
            currentYearData.rollBackReclamationAcceptance();
            throw error
        }
    }

    public async declinePendingReclamation(adapter:TSpecifiquePort , adminNote?: string ): Promise<void>{
        const currentYearDataVM = this.currentYearData();
        if (currentYearDataVM.status !== "ready"){
            console.warn("Cannot change teaching loads, current year data not ready.");
            return;
        }
        const currentYearData: TYearData = currentYearDataVM.data;
        try{
            const pending = currentYearData.pendingReclamation$();
            if (!pending) throw new Error("No pending reclamation");
            let teacherNotificationMessage :NotifRejectWith | NotifRejectWithout ;
            let reclmationMessage :ReclRejectWith | ReclRejectWithout ;
            if (!adminNote || adminNote.trim().length === 0) {
                reclmationMessage = ReclamationMessagesGenerator.REJECTION_WITHOUT_ADMIN_JUSTIFICATION();
                teacherNotificationMessage = NotificationMessagesGenerator.REJECTION_WITHOUT_ADMIN_JUSTIFICATION();
            }
            else {
                teacherNotificationMessage = NotificationMessagesGenerator.REJECTION_WITH_ADMIN_JUSTIFICATION(adminNote);
                reclmationMessage = ReclamationMessagesGenerator.REJECTION_WITH_ADMIN_JUSTIFICATION(adminNote);
            }

            currentYearData.declinePendingReclmation(reclmationMessage);
            await adapter.rejectReclamation(pending.id, reclmationMessage,teacherNotificationMessage);
        } catch(error){
            console.error("Failed to decline reclmation:", error);
            currentYearData.rollBackReclamationDecline();
            // throw for the ui to handle Error
            throw error
        }
    }

}