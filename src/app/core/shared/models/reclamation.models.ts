

export enum ReclamationStatusEnum {
    PENDING = "PENDING",
    RESOLVED = "RESOLVED",
    REJECTED = "REJECTED"
}
export interface IReclamationData {
    id: string;
    overtime_status_id: string;
    reclaimed_at: Date;
    handled_at: Date | null;
    details: IReclamationDetails; 
    reclaimed_by: string;
    status: ReclamationStatusEnum;
    message:string|null;
}

export interface IReclamationDetails {
  reclamationSem1: Array<'c' | 'td' | 'tp'>;
  reclamationSem2: Array<'c' | 'td' | 'tp'>;
  customReclamation: string|null;
}
export interface IReclamationManagerSnapshot {
    pendingReclamation: IReclamationData | null;
    history: IReclamationData[];
}


// messages.ts
export const ReclamationMessagesGenerator = {
  ACCEPTANCE_WITH_CHANGES :(changes:string): ReclAcceptance =>`Modifications appliquées : ${changes}.`,
  REJECTION_WITHOUT_ADMIN_JUSTIFICATION: (): ReclRejectWithout =>"Réclamation rejetée sans justification.",
  REJECTION_WITH_ADMIN_JUSTIFICATION: (justification: string): ReclRejectWith =>`Réclamation rejetée. Justification : ${justification}.`,
};

export const NotificationMessagesGenerator = {
    REJECTION_WITHOUT_ADMIN_JUSTIFICATION:():NotifRejectWithout => "Votre réclamation n’a pas été retenue. Vous pouvez contacter l’administration pour plus d’informations.",
    REJECTION_WITH_ADMIN_JUSTIFICATION: (justification: string): NotifRejectWith => `Votre réclamation n’a pas été retenue pour la raison suivante : ${justification}. Vous pouvez contacter l’administration pour plus d’informations.`,
    ACCEPTANCE_WITH_CHANGES: (changes: string): NotifAcceptance => `Votre réclamation a été acceptée. Les modifications suivantes ont été appliquées à votre charge horaire : ${changes}.`,
}

export type ReclAcceptance= `Modifications appliquées : ${string}.`;
export type ReclRejectWith = `Réclamation rejetée. Justification : ${string}.`;
export type ReclRejectWithout = "Réclamation rejetée sans justification.";


export type NotifAcceptance = `Votre réclamation a été acceptée. Les modifications suivantes ont été appliquées à votre charge horaire : ${string}.`;
export type NotifRejectWith= `Votre réclamation n’a pas été retenue pour la raison suivante : ${string}. Vous pouvez contacter l’administration pour plus d’informations.`;
export type NotifRejectWithout = "Votre réclamation n’a pas été retenue. Vous pouvez contacter l’administration pour plus d’informations.";

export type ReclMessage = ReclAcceptance | ReclRejectWith | ReclRejectWithout;
export type NotifMessage = NotifAcceptance | NotifRejectWith | NotifRejectWithout;