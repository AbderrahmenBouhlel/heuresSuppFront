// reclmation ctx
export interface ReclmationSubmittedCtx {
  reclamationId: string;
  overtimeStatusId: number;
  senderName: string;
  details: {
    reclamationSem1: ('c' | 'td' | 'tp')[];
    reclamationSem2: ('c' | 'td' | 'tp')[];
    customReclamation: string | null;
  };
  reclamerAt: string; // ISO timestamp
  resolvedAt: string | null;
  resolved: boolean;
  reclamedBy: string; // teacher ID
}



