import type { Timestamp } from "firebase/firestore";

export type UserRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export type EmploymentStatus = "ACTIVE" | "INACTIVE";

export interface User {
  uid: string;
  employeeId: string;

  name: string;
  email: string;
  phoneNumber: string | null;
  photoURL: string | null;

  departmentId: string;
  positionId: string;

  role: UserRole;
  employmentStatus: EmploymentStatus;

  joiningDate: Timestamp;
  leavingDate: Timestamp | null;
  deactivedAt: Timestamp | null;
  deactivatedBy: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
