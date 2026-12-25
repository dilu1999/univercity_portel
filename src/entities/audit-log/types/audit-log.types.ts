import type { BaseEntity, UUID, UserRole } from "@/src/shared/types";

export type AuditSeverity = "INFO" | "WARNING" | "CRITICAL";

export interface AuditLog extends BaseEntity {
  universityId: UUID | null;
  actorId: UUID;
  actorName: string;
  actorRole: UserRole;
  action: string;
  resourceType: string;
  resourceId: UUID;
  severity: AuditSeverity;
  metadata: Record<string, unknown>;
  timestamp: string;
}
