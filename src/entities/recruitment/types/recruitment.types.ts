import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type RecruitmentStage =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "SHORTLISTED"
  | "INTERVIEWING"
  | "OFFERED"
  | "SELECTED"
  | "REJECTED";

export interface Recruitment extends TenantScopedEntity {
  vacancyId: UUID;
  vacancyTitle: string;
  studentId: UUID;
  studentName: string;
  matchScore: number;
  stage: RecruitmentStage;
  consentVerified: boolean;
  interviewId: UUID | null;
  status: "ACTIVE" | "CLOSED";
}
