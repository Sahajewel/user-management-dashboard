import type { Timestamp } from "firebase/firestore";

export type NotificationType =
  | "DEPARTMENT_CHANGED"
  | "POSITION_CHANGED"
  | "PROFILE_UPDATED"
  | "ADMIN_REQUEST_APPROVED"
  | "ADMIN_REQUEST_REJECTED"
  | "NAME_CHANGED_APPROVED"
  | "NAME_CHANGED_REJECTED"
  | "EMAIL_CHANGED_APPROVED"
  | "EMAIL_CHANGED_REJECTED"
  | "ACCOUNT_DEACTIVATED";

export interface Notification {
  id: string;
  recipientUid: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  readAt: Timestamp | null;
  relatedEntityId: string | null;

  createdAt: Timestamp;
}
