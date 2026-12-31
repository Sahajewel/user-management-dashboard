import type { Timestamp } from "firebase/firestore";

export type DepartmentStatus = "ACTIVE" | "INACTIVE";

export interface Department {
  id: string;
  name: string;
  description: string | null;
  status: DepartmentStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deactivatedAt: Timestamp | null;
  deactivatedBy: string | null;
}
