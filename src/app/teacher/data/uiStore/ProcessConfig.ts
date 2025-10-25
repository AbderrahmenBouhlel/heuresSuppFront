import { ProcessStatusEnum } from "../../../core/shared/models/overtimeProcess.models";

export const processStateConfig = { 
    NON_SOUMIS: {  verifyButton: false, reclamerButton: false, downloadButtons: false, }, 
    SOUMIS_ADMIN: { verifyButton: true, reclamerButton: true, downloadButtons: false, }, 
    RECLAMATION: { verifyButton: false, reclamerButton: false, downloadButtons: false, }, 
    VERIFIE_ENSEIGNANT: { verifyButton: false, reclamerButton: false, downloadButtons: false, },
    ATTENTE_DE_PAIEMENT: {verifyButton: false, reclamerButton: false, downloadButtons: false, },
    MEMOIRE_PAIEMENT: {  verifyButton: false, reclamerButton: false, downloadButtons: true, },  
};

export const processOrder: Record<ProcessStatusEnum, number> = {
    [ProcessStatusEnum.NON_SOUMIS]: 0,
    [ProcessStatusEnum.SOUMIS_ADMIN]: 1,
    [ProcessStatusEnum.RECLAMATION]: 2, // sits between SOUMIS_ADMIN and VERIFIE_ENSEIGNANT
    [ProcessStatusEnum.VERIFIE_ENSEIGNANT]: 3,
    [ProcessStatusEnum.ATTENTE_DE_PAIEMENT]: 4,
    [ProcessStatusEnum.MEMOIRE_PAIEMENT]: 5,
  };



export const statusSteps = [
    { etat: ProcessStatusEnum.NON_SOUMIS, humanReadable: 'Non soumis' },
    { etat: ProcessStatusEnum.SOUMIS_ADMIN, humanReadable: 'Soumis par Admin' },
    { etat: ProcessStatusEnum.RECLAMATION, humanReadable: 'Réclamation' },
    { etat: ProcessStatusEnum.VERIFIE_ENSEIGNANT, humanReadable: 'Vérifié par Enseignant' },
    { etat: ProcessStatusEnum.ATTENTE_DE_PAIEMENT, humanReadable: 'En attente de paiement' },
    { etat: ProcessStatusEnum.MEMOIRE_PAIEMENT, humanReadable: 'Mémoire de paiement' },
  ];

export function isAfter(a: ProcessStatusEnum, b: ProcessStatusEnum): boolean {
  console.log('Comparing:', a, b);
return processOrder[a] > processOrder[b];
}