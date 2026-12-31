import type { Timestamp } from "firebase/firestore";

export type AuditAction =
  | "EMPLOYEE_CREATED"
  | "EMPLOYEE_DEACTIVATED"
  | "EMPLOYEE_REACTIVATED"
  | "ROLE_CHANGED"
  | "DEPARTMENT_CREATED"
  | "DEPARTMENT_UPDATED"
  | "DEPARTMENT_DEACTIVATED"
  | "POSITION_CREATED"
  | "POSITION_UPDATED"
  | "POSITION_DEACTIVATED"
  | "EMPLOYMENT_CHANGED"
  | "NAME_CHANGED"
  | "EMAIL_CHANGED"
  | "PHONE_CHANGED"
  | "PROFILE_PHOTO_CHANGED"
  | "ADMIN_REQUEST_APPROVED"
  | "ADMIN_REQUEST_REJECTED";

export interface AuditLog {
  id: string;
  actorUid: string;
  targetUid: string | null;
  action: AuditAction;
  entityType: string;
  entityId: string;
  oldValue: Record<string, unknown> | null;
  newValue: Record<string, unknown> | null;
  createdAt: Timestamp;
}
