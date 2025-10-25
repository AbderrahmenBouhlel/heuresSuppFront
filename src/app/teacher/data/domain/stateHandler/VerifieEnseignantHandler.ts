import { IYearStateHandler } from "./IYearStateHandler";



export class VerifieEnseignantHandler implements IYearStateHandler {
    canVerify(): boolean { return false; }
    canReclaim(): boolean { return false; }
    canDownloadRecu(): boolean { return false; }
  
    verifySem1(): void { throw new Error("Already verified by teacher."); }
    verifySem2(): void { throw new Error("Already verified by teacher."); }
    verifyAnnuelAndSubmit(): void { throw new Error("Already verified by teacher."); }
  
    isFullyVerified(): boolean { return true; }
  
    async submitVerification(): Promise<void> {
      throw new Error("Already verified.");
    }
  
    rolleBackVerification(): void {
      throw new Error("Cannot roll back verification in this state.");
    }
    
  
    async downloadRecu(): Promise<void> {
      throw new Error("No receipt yet, payment pending.");
    }
  
    async downloadMemoire(): Promise<void> {
      throw new Error("No memo yet, payment pending.");
    }
  }