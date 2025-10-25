// context

export interface ReclamationSubmittedCtx {
  reclamationId: string;         // FK → reclamations.id
  academicYearCode: string;      // e.g. "2025-2026"
  teacherName: string;           // denormalized for display (Prof. Asma Achour)
  summary: string;               // short human-friendly summary
  reclaimedAt: string;           // ISO timestamp
}


export interface ChargePublishedCtx {
  academicYearId: string;   // e.g. "35"
  academicYearCode: string; // e.g. "2024-2025"
  publishedAt: string;      // ISO timestamp
  message?: string;         // optional, human-readable
}

export interface ReclamationHandledCtx {
  reclamationId: string;
  status: 'RESOLVED' | 'REJECTED';
  academicYearId: string;   // e.g. "35"
  academicYearCode: string; // e.g. "2024-2025"
  message?: string | null;       // optional admin note
  handledAt: string;             // ISO timestamp
  handledBy: string;             // admin id
}

export interface PaymentIssuedCtx {
  paymentId: string;          // internal payment record
  academicYearId: string;     // academic year
  totalAmount: number;        // final amount to be paid
  issuedAt: string;           // ISO timestamp
  processedBy: string;        // admin/finance staff
  receiptUrl: string;         // PDF link for download
  message?: string;           // friendly notification text
}


// notification

export type NotificationType =
  | 'CHARGE_PUBLISHED'
  | 'RECLAMATION_SUBMITTED'
  | 'RECLAMATION_HANDLED'
  | 'PAYMENT_ISSUED';


export type Notification =
| {
    id: string;
    type: 'CHARGE_PUBLISHED';
    academicYearId: string ;
    context: ChargePublishedCtx; // TODO: define context for CHARGE_PUBLISHED
    createdBy: string;
    createdAt: string;
    creatorName: string; // denormalized for display (e.g. "Prof. Asma Achour")
  }
| {
    id: string;
    type: 'RECLAMATION_SUBMITTED';
    academicYearId: string ;
    context: ReclamationSubmittedCtx;
    createdBy: string;
    createdAt: string;
    creatorName: string;
  }
| {
    id: string;
    type: 'RECLAMATION_HANDLED';
    academicYearId: string ;
    context: ReclamationHandledCtx; // TODO: define context for RECLAMATION_RESOLVED
    createdBy: string;
    createdAt: string;
    creatorName: string;
  }
| {
    id: string;
    type: 'PAYMENT_ISSUED';
    academicYearId: string ;
    context: PaymentIssuedCtx; // TODO: define context for PAYMENT_ISSUED
    createdBy: string;
    createdAt: string;
    creatorName: string;
  };





// user_notification.
export type NotificationStatus =
  | 'DELIVERED'
  | 'READ'
  | 'ARCHIVED';

export interface UserNotification {
  id: string; // UUID
  notificationId: string; // FK → Notification.id
  recipientId: number;
  status: NotificationStatus;
  readAt?: string | null; // nullable timestamp
  meta?: Record<string, any> | null; // optional JSON
}



// A joined shape your API can return directly
export interface AnyNotification extends UserNotification {
  notification: Notification;
}