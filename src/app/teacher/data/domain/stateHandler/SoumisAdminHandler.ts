import { IYearStateHandler } from './IYearStateHandler';



export class SoumisAdminHandler implements IYearStateHandler {
    public sem1Verified = false;
    public sem2Verified = false;
    public fullyVerified = false ;
    public teacherCanReclaim = true;

    canVerify(): boolean { return true; }
    canReclaim(): boolean { return this.teacherCanReclaim; }
    canDownloadRecu(): boolean { return false; }
  
    verifySem1(): void { 
      this.sem1Verified = true;
      console.log("Semester 1 verified ✅"); 
    }
    verifySem2(): void { 
      this.sem2Verified = true;
      console.log("Semester 2 verified ✅"); 
    }
    verifyAnnuelAndSubmit(): void {
      if (!this.sem1Verified || !this.sem2Verified) {
        throw new Error("Both semesters must be verified before annual verification.");
      }
      this.fullyVerified = true;
      this.teacherCanReclaim = false; // After annual verification, reclamation is no longer allowed
    }
  
    isFullyVerified(): boolean { return this.fullyVerified; }

    public rolleBackVerification(): void {
      this.sem1Verified = false;
      this.sem2Verified = false;
      this.fullyVerified = false;
      this.teacherCanReclaim = true; // After rollback, reclamation is allowed again
      console.log("Verification rolled back. All semesters are now unverified.");
    }

    async downloadRecu(): Promise<void> {
        console.log("Not allowed: state = NON_SOUMIS");
    }

    async downloadMemoire(): Promise<void> {
    console.log("Not allowed: state = NON_SOUMIS");
    }
  }
  