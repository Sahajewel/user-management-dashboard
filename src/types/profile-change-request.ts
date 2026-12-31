import type { Timestamp } from "firebase/firestore";

export type ProfileChangedType = "NAME" | "EMAIL";
export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
export interface ProfileChangedRequest {
  id: string;
  uid: string;
  changeType: ProfileChangedType;
  oldValue: string;
  newValue: string;
  status: RequestStatus;
  reason: string | null;
  reviewNote: string | null;
  reviewedBy: string | null;
  reviewedAt: Timestamp | null;
  createdAt: Timestamp;
  cancelledAt: Timestamp | null;
}
