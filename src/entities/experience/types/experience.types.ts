import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type ExperienceType = "WORK" | "INTERNSHIP" | "VOLUNTEER" | "RESEARCH";

export interface Experience extends TenantScopedEntity {
  studentId: UUID;
  jobTitle: string;
  organization: string;
  experienceType: ExperienceType;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  status: "ACTIVE" | "ARCHIVED";
}
