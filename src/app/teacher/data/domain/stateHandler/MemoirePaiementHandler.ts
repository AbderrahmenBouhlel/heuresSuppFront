import { IYearStateHandler } from "./IYearStateHandler";


export class MemoirePaiementHandler implements IYearStateHandler {
    canVerify(): boolean { return false; }
    canReclaim(): boolean { return false; }
    canDownloadRecu(): boolean { return true; }
  
    verifySem1(): void { throw new Error("Already finalized."); }
    verifySem2(): void { throw new Error("Already finalized."); }
    verifyAnnuelAndSubmit(): void {throw new Error("Already finalized.");}

  
    isFullyVerified(): boolean { return true; }
  
    async submitVerification(): Promise<void> {
      throw new Error("Already finalized, cannot submit.");
    }
  
  
    rolleBackVerification(): void {
      throw new Error("Cannot roll back verification in this state.");
    }
    
    async downloadRecu(): Promise<void> {
      console.log("Downloading receipt...");
    }
  
    async downloadMemoire(): Promise<void> {
      console.log("Downloading payment memo...");
    }
  }