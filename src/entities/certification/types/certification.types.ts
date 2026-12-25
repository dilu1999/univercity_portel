import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type CertificationVerificationStatus =
  | "VERIFIED"
  | "PENDING_VERIFICATION"
  | "REJECTED";

export interface Certification extends TenantScopedEntity {
  studentId: UUID;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string | null;
  credentialId: string;
  verificationStatus: CertificationVerificationStatus;
  status: "ACTIVE" | "EXPIRED";
}
