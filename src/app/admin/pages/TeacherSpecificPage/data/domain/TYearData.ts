import { Signal } from "@angular/core";
import { ReclamationManager } from "./TYearData/ReclamationManager/ReclamationManager";
import { TeachingLoads } from "./TYearData/TeachingLoad/TeachingLoads";
import { IReclamationData,ReclamationStatusEnum } from "../../../../../core/shared/models/reclamation.models";
import { OvertimeProcessSnapshot } from "../../../../../core/shared/models/overtimeProcess.models";
import { ITeacherAnnualReport } from "../models/models";
import { computed } from "@angular/core";
import { OvertimeProcess } from "./TYearData/OvertimeProcess/OvertimeProcess";
import { TeachingLoadChange } from "../../../../../core/shared/models/teachingLoads.models";
import { ProcessStatusEnum } from "../../../../../core/shared/models/overtimeProcess.models";
import { ReclAcceptance, ReclRejectWith ,ReclRejectWithout } from "../../../../../core/shared/models/reclamation.models";

export class TYearData {
    private _reclamationManager: ReclamationManager;
    private _teachingLoads: TeachingLoads;
    private _overtimeProcess: OvertimeProcess;

    private constructor(
        reclamationManager: ReclamationManager,
        teachingLoads: TeachingLoads,
        overtimeProcess: OvertimeProcess,
    ) {
        this._reclamationManager = reclamationManager;
        this._teachingLoads = teachingLoads;
        this._overtimeProcess = overtimeProcess;
    }

    
    public static create(rawData: ITeacherAnnualReport): TYearData {
        // Step 1: Create the sub-managers using their own factory methods
        const reclamationManager = ReclamationManager.create(rawData.reclamations);
        const teachingLoads = new TeachingLoads(
            rawData.teachingLoads.sem1,
            rawData.teachingLoads.sem2,
            rawData.teachingLoads.annuel
        );
        const overtimeProcess = new OvertimeProcess(
            rawData.overtimeProcess.id,
            rawData.overtimeProcess.currentStatus
        );

        // Step 2: Return a new, fully composed instance
        return new TYearData(reclamationManager, teachingLoads, overtimeProcess);
    }
 


    /*----------------------------------- yearData related VMs for UI-------------------------------------*/
    public get pendingReclamation$():Signal<IReclamationData | null> {
        return this._reclamationManager.pendingReclamation$;
    }
    public get hasPendingReclamation$():Signal<boolean> {
        return this._reclamationManager.hasPendingReclamation$;
    }
    public get reclamationHistory$():Signal<IReclamationData[]> {
        return this._reclamationManager.history$;
    }
    
    public overtimeProcess$ = computed<Signal<OvertimeProcessSnapshot>>(()=>{
        return this._overtimeProcess.overtimeProcess$;
    });
    
    public teachingLoads$ = computed(() => {
        return this._teachingLoads.teachingLoads$();
    });

    /*----------------------------------- yearData related actions -------------------------------------*/


    // Define the type outside the class


 

    public rollBackReclamationAcceptance(){
        this._teachingLoads.rollback();
        this._overtimeProcess.rollback();
        this._reclamationManager.rollback();

    }
    public rollBackReclamationDecline(){
        this._overtimeProcess.rollback();
        this._reclamationManager.rollback();
    }


    public async acceptPendingReclmation(withChanges: TeachingLoadChange[] , reclamationMessage:ReclAcceptance){ {
        const pending :IReclamationData | null = this._reclamationManager.pendingReclamation$();
        if (!pending) {
            throw new Error("No pending reclamation to accept.");
        }
        // optimistic update the UI
        this._teachingLoads.batchUpdate(withChanges);
        this._reclamationManager.handleReclamation(reclamationMessage , ReclamationStatusEnum.RESOLVED);
        this._overtimeProcess.changeState(ProcessStatusEnum.SOUMIS_ADMIN);
    }

        //1/ update ooptimisstaclyy the UI to:
        //  1- change the status of the pending reclamtion to resolved 
        //  2-chnage teaching loads to refelect the chnages that happen 
        //  3- chnage overtimeProcess
        //2/ call backend enpint which in form of transcation handle both operations
        // operations are : 
        // 1-chnaging reclmation status to resolved 
        // 2-update teachign loads 
        // 3-notify the teacher about the acceptance and the modification applied
        // if anyone of them fails then transcation will be discared and all chnages tha hapen in DB will be rolled back and erro will be thrown
        // 3/ get a response from the backend 
        //      if error:
        //          rollback teachingLoads modification
        //          rollback reclmation modifcation 
        //          show erro message
        //          throw erro to ui to handle           
    
    }
    public declinePendingReclmation(reclmationMessage?:ReclRejectWith | ReclRejectWithout){ {
        const pending :IReclamationData | null = this._reclamationManager.pendingReclamation$();
        if (!pending) {
            throw new Error("No pending reclamation to accept.");
        }

        this._reclamationManager.handleReclamation(reclmationMessage as string , ReclamationStatusEnum.REJECTED);
        this._overtimeProcess.changeState(ProcessStatusEnum.SOUMIS_ADMIN);
    }

        //1/ update ooptimisstaclyy the UI to:
        //  1- change the status of the pending reclamtion to rejected 
        //  2- chnage overtimeProcess
        //2/ call backend enpint which in form of transcation handle all needed operations
        // operations are : 
        // 1-chnaging reclmation status to rejected
        // 2-notify the teacher about the rejection and the modification applied
        // if anyone of them fails then transcation will be discared and all chnages tha hapen in DB will be rolled back and erro will be thrown
        // 3/ get a response from the backend 
        //      if error:
        //          rollback overtimeProcess modification
        //          rollback reclmation modifcation 
        //          show erro message
        //          throw erro to ui to handle           
    
    }


}

