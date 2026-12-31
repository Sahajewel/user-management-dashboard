import type { Timestamp } from "firebase/firestore";

export interface EmailHistory {
  id: string;
  uid: string;
  oldEmail: string;
  newEmail: string;
  changedBy: string;
  changedAt: Timestamp;
  reason: string | null;
}
