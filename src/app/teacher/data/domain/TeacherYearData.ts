

import { TeachingLoadsSnapshot } from "../../../core/shared/models/teachingLoads.models";
import { ProcessStatusEnum , OvertimeProcessSnapshot} from "../../../core/shared/models/overtimeProcess.models";
import { IYearStateHandler } from "./stateHandler/IYearStateHandler";
import { SoumisAdminHandler } from "./stateHandler/SoumisAdminHandler";
import { ReclamationHandler } from "./stateHandler/ReclamationHandler";
import { NonSoumisHandler } from "./stateHandler/NonSoumisHandler";
import { AttenteDePaiementHandler } from "./stateHandler/AttenteDePaiementHandler";
import { MemoirePaiementHandler } from "./stateHandler/MemoirePaiementHandler";
import { VerifieEnseignantHandler } from "./stateHandler/VerifieEnseignantHandler";
import { computed } from "@angular/core";

/*
{
  teachingLoads : {
    sem1: {
      C: { assigned: 0, id: null },
      TD: { assigned: 0, id: null },
      TP: { assigned: 0, id: null },
      sommeTDEquiv: 0,
      semesterId: null
    },
    sem2: {
      C: { assigned: 0, id: null },
      TD: { assigned: 0, id: null },
      TP: { assigned: 0, id: null },
      sommeTDEquiv: 0,
      semesterId: null
    },
    annuel: {
      C: { assigned: 0, id: null },
      TD: { assigned: 0, id: null },
      TP: { assigned: 0, id: null },
      sommeTDEquiv: 0,
      semesterId: null
    }
  },
  overtimeProcess: {
    currentState: ProcessStatusEnum.NON_SOUMIS,
    id: null
  },
  shallow: boolean = false, // ← new
  fetchStatus: 'ok' | 'failed' | 'shallow' = 'ok
  stateHandler : IYearStateHandler
}
*/

export class TeacherYearData {
    public teachingLoads:  TeachingLoadsSnapshot  ;
    private overtimeProcess: OvertimeProcessSnapshot;
    private stateHandler : IYearStateHandler ;

   
    constructor( teachingLoads: TeachingLoadsSnapshot, overtimeProcess: OvertimeProcessSnapshot) {
      this.teachingLoads = teachingLoads;
      this.overtimeProcess = overtimeProcess;

      this.stateHandler = this.createHandler(overtimeProcess ? overtimeProcess.currentStatus :ProcessStatusEnum.NON_SOUMIS);
    }
    
    static fromApi(apiData: TeacherYearData): TeacherYearData {
        return new TeacherYearData(
          apiData.teachingLoads,
          {
            currentStatus: apiData.overtimeProcess.currentStatus,
            id: apiData.overtimeProcess.id ?? null ,
            academicYearId: apiData.overtimeProcess.academicYearId ?? null
          }
        );
    }


    // getters methods
    public getProcessStatus = computed<ProcessStatusEnum>(() => {
      return this.overtimeProcess.currentStatus ?? ProcessStatusEnum.NON_SOUMIS;
    });
    public getTeacherLoads = computed<TeachingLoadsSnapshot>(() => {
      return this.teachingLoads ;
    });

    get overtimeProcessId(): string | null {
      return this.overtimeProcess.id ?? null;
    }


    public canVerify(): boolean { return this.stateHandler.canVerify();}
    public isFullyVerified(): boolean { return this.stateHandler.isFullyVerified();}
    public canReclaim(): boolean { return this.stateHandler.canReclaim();}
    public canDownloadRecu(): boolean { return this.stateHandler.canDownloadRecu(); }

  
    // create the right handler for the current state
    private createHandler(state: ProcessStatusEnum): IYearStateHandler {
      switch (state) {
        case ProcessStatusEnum.SOUMIS_ADMIN: return new SoumisAdminHandler();
        case ProcessStatusEnum.VERIFIE_ENSEIGNANT: return new VerifieEnseignantHandler();
        // etc.
        case ProcessStatusEnum.RECLAMATION: return new ReclamationHandler();
        case ProcessStatusEnum.NON_SOUMIS: return new NonSoumisHandler();
        case ProcessStatusEnum.ATTENTE_DE_PAIEMENT: return new AttenteDePaiementHandler();
        case ProcessStatusEnum.MEMOIRE_PAIEMENT: return new MemoirePaiementHandler();
        default: return new NonSoumisHandler(); // Default handler for unknown states
      }
    }
    public setCurrentOvertimeState(newState :ProcessStatusEnum){
      this.overtimeProcess.currentStatus = newState;
      this.stateHandler = this.createHandler(newState);
    }


    // functions to excecute actions
    public verifySem1(): void {
      if (this.stateHandler.canVerify()) {
        this.stateHandler.verifySem1();
      } else {
        console.warn("Cannot verify Semester 1 in current state:", this.overtimeProcess.currentStatus);
      }
    }
    public verifySem2(): void {
      if (this.stateHandler.canVerify()) {
       this.stateHandler.verifySem2();
      } else {
        console.warn("Cannot verify Semester 2 in current state:", this.overtimeProcess.currentStatus);
      }
    }
    public verifyAnnuelAndSubmit(): void {
      if (this.stateHandler.canVerify()) {
        this.stateHandler.verifyAnnuelAndSubmit();
      } else {
        console.warn("Cannot verify Annual in current state:", this.overtimeProcess.currentStatus);
      }
    }
    
    public rolleBackVerification(): void {
      this.stateHandler.rolleBackVerification();
    }

    // Soumis Admin specific methods
    get sem1Verified(): boolean {
      if (this.stateHandler instanceof SoumisAdminHandler) {
          return this.stateHandler.sem1Verified;
      }
      return false;
    }

    get sem2Verified(): boolean {
        if (this.stateHandler instanceof SoumisAdminHandler) {
            return this.stateHandler.sem2Verified;
        }
        return false;
    }
  
}