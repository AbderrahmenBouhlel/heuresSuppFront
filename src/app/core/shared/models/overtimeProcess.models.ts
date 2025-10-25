

export enum ProcessStatusEnum {
  NON_SOUMIS = 'NON_SOUMIS',
  SOUMIS_ADMIN = 'SOUMIS_ADMIN',
  RECLAMATION = 'RECLAMATION',
  VERIFIE_ENSEIGNANT = 'VERIFIE_ENSEIGNANT',
  ATTENTE_DE_PAIEMENT = 'ATTENTE_DE_PAIEMENT',
  MEMOIRE_PAIEMENT = 'MEMOIRE_PAIEMENT'
}


export type OvertimeProcessSnapshot = {
    currentStatus: ProcessStatusEnum;
    id: string ;
    academicYearId: string;
};
