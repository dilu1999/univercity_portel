import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type DegreeLevel = "DIPLOMA" | "BACHELOR" | "MASTER" | "DOCTORATE";

export interface DegreeProgramme extends TenantScopedEntity {
  departmentId: UUID;
  title: string;
  code: string;
  level: DegreeLevel;
  durationYears: number;
  credits: number;
  status: "ACTIVE" | "INACTIVE";
}

export interface CreateDegreeProgrammeInput {
  universityId: UUID;
  departmentId: UUID;
  title: string;
  code: string;
  level: DegreeLevel;
  durationYears: number;
  credits: number;
}
