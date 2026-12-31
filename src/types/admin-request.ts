import type { Timestamp } from "firebase/firestore";

export type AdminRequestStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED";

export interface AdminRequest {
  id: string;
  uid: string;
  reason: string | null;
  status: AdminRequestStatus;
  reviewNote: string | null;
  reviewedBy: string | null;
  reviewedAt: Timestamp | null;
  createdAt: Timestamp | null;
  cooldownUntil: Timestamp | null;
}
