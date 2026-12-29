import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type InterviewType = "VIDEO" | "PHONE" | "ONSITE" | "TECHNICAL";
export type InterviewStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED";
export type InterviewResult = "PENDING" | "PASSED" | "FAILED";

export interface Interview extends TenantScopedEntity {
  recruitmentId: UUID;
  candidateName: string;
  vacancyTitle: string;
  interviewType: InterviewType;
  scheduledAt: string;
  interviewerName: string;
  result: InterviewResult;
  feedback: string | null;
  minutes?: string | null;
  documents?: string[];
  status: InterviewStatus;
}

export interface CreateInterviewInput {
  universityId: UUID;
  recruitmentId: UUID;
  candidateName: string;
  vacancyTitle: string;
  interviewType: InterviewType;
  scheduledAt: string;
  interviewerName: string;
}
