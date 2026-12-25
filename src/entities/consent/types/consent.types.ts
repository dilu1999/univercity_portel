import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type ConsentStatus = "GRANTED" | "PENDING" | "WITHDRAWN" | "EXPIRED";
export type ConsentDataScope =
  | "ACADEMIC_SUMMARY"
  | "SKILLS"
  | "CV"
  | "TRANSCRIPT"
  | "CERTIFICATIONS";

export interface Consent extends TenantScopedEntity {
  studentId: UUID;
  purpose: string;
  dataScope: ConsentDataScope[];
  consentVersion: string;
  grantedAt: string | null;
  withdrawnAt: string | null;
  status: ConsentStatus;
}
