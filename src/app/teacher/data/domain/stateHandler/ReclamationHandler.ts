
import { IYearStateHandler } from './IYearStateHandler';

export class ReclamationHandler implements IYearStateHandler {
    canVerify(): boolean { return false; }
    canReclaim(): boolean { return true; }
    canDownloadRecu(): boolean { return false; }
  
    verifySem1(): void { throw new Error("Cannot verify while in Reclamation state."); }
    verifySem2(): void { throw new Error("Cannot verify while in Reclamation state."); }
    verifyAnnuelAndSubmit(): void { throw new Error("Cannot verify while in Reclamation state."); }

  
    isFullyVerified(): boolean { return false; }
  
    async submitVerification(): Promise<void> {
      throw new Error("Cannot submit verification while in Reclamation state.");
    }
  
    rolleBackVerification(): void {
      throw new Error("Cannot roll back verification in this state.");
    }
    
  
    async downloadRecu(): Promise<void> {
      throw new Error("No receipt available in Reclamation state.");
    }
  
    async downloadMemoire(): Promise<void> {
      throw new Error("No memo available in Reclamation state.");
    }
  }