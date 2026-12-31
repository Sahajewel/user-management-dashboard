import type { Timestamp } from "firebase/firestore";

export interface EmploymentHistory {
  id: string;
  uid: string;
  departmentId: string;
  positionId: string;
  effectiveFrom: Timestamp;
  effectiveTo: Timestamp | null;
  changedBy: string;
  reason: string | null;
  createdAt: Timestamp;
}
