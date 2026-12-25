import type { BaseEntity, UUID } from "@/src/shared/types";

export type UniversityVerificationStatus =
  | "VERIFIED"
  | "PENDING_VERIFICATION"
  | "REJECTED";
export type UniversityStatus = "ACTIVE" | "PENDING" | "SUSPENDED" | "INACTIVE";

export interface University extends BaseEntity {
  name: string;
  code: string;
  registrationNumber: string;
  country: string;
  city: string;
  website: string;
  contactEmail: string;
  verificationStatus: UniversityVerificationStatus;
  subscriptionId: UUID | null;
  activeStudentCount: number;
  status: UniversityStatus;
}

export interface CreateUniversityInput {
  name: string;
  code: string;
  registrationNumber: string;
  country: string;
  city: string;
  website: string;
  contactEmail: string;
}
