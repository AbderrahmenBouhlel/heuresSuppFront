import { IYearStateHandler } from './IYearStateHandler';



export class NonSoumisHandler implements IYearStateHandler {
    canVerify(): boolean { return false; }
    canReclaim(): boolean { return false; }
    canDownloadRecu(): boolean { return false; }
  
    verifySem1(): void { console.log("Not allowed: state = NON_SOUMIS"); }
    verifySem2(): void { console.log("Not allowed: state = NON_SOUMIS"); }
    verifyAnnuelAndSubmit(): void { console.log("Not allowed: state = NON_SOUMIS"); }
  
    isFullyVerified(): boolean { return false; }
  
    async submitVerification(): Promise<void> {
      console.log("Not allowed: state = NON_SOUMIS");
    }
  
    rolleBackVerification(): void {
      throw new Error("Cannot roll back verification in this state.");
    }
    



    async downloadRecu(): Promise<void> {
      console.log("Not allowed: state = NON_SOUMIS");
    }
    async downloadMemoire(): Promise<void> {
      console.log("Not allowed: state = NON_SOUMIS");
    }
}