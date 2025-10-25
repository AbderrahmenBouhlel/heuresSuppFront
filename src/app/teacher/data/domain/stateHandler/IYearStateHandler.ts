




export interface IYearStateHandler {
    canVerify(): boolean ;
    canReclaim(): boolean ;
    canDownloadRecu(): boolean;

    verifySem1(): void ;
    verifySem2(): void ;
    verifyAnnuelAndSubmit(): void; // Optional, not all handlers may implement this

    isFullyVerified(): boolean ;

    rolleBackVerification(): void;

    downloadRecu(): Promise<void>;
    downloadMemoire(): Promise<void>;
}