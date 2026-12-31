import type { Timestamp } from "firebase/firestore";

export type PositionStatus = "ACTIVE" | "INACTIVE";

export interface Position {
  id: string;
  title: string;
  description: string | null;
  departmentId: string | null;
  status: PositionStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deactivateAt: Timestamp | null;
  deactivatedBy: string | null;
}
