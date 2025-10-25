import { IYearStateHandler } from "./IYearStateHandler";

export class AttenteDePaiementHandler implements IYearStateHandler {
    canVerify(): boolean { return false; }
    canReclaim(): boolean { return false; }
    canDownloadRecu(): boolean { return false; }
    
  
    verifySem1(): void { throw new Error("Verification already done."); }
    verifySem2(): void { throw new Error("Verification already done."); }
    verifyAnnuelAndSubmit(): void { throw new Error("Verification already done."); }

  
    isFullyVerified(): boolean { return true; }
  
    async submitVerification(): Promise<void> {
      throw new Error("Already submitted, waiting for payment.");
    }
  
    rolleBackVerification(): void {
      throw new Error("Cannot roll back verification in this state.");
    }
    
  
    async downloadRecu(): Promise<void> {
      throw new Error("Receipt not available yet.");
    }
  
    async downloadMemoire(): Promise<void> {
      throw new Error("Memo not available yet.");
    }
  }