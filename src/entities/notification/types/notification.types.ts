import type { BaseEntity, UUID } from "@/src/shared/types";

export type NotificationCategory =
  | "VERIFICATION"
  | "RECRUITMENT"
  | "INTERVIEW"
  | "BILLING"
  | "CONSENT"
  | "SYSTEM";

export interface Notification extends BaseEntity {
  recipientUserId: UUID;
  category: NotificationCategory;
  title: string;
  message: string;
  isRead: boolean;
  status: "ACTIVE" | "ARCHIVED";
}
