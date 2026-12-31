import type { Timestamp } from "firebase/firestore";

export interface PhoneHistory {
  id: string;
  uid: string;
  oldPhone: string | null;
  newPhone: string;
  changedBy: string;
  changedAt: Timestamp;
  reason: string | null;
}
