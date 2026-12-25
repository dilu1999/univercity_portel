import type { BaseEntity, TenantScopedEntity, UUID } from "@/src/shared/types";

export type SkillCategory = "TECHNICAL" | "SOFT" | "LANGUAGE" | "DOMAIN";
export type SkillProficiency = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";

export interface Skill extends BaseEntity {
  name: string;
  category: SkillCategory;
  description: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface StudentSkill extends TenantScopedEntity {
  studentId: UUID;
  skillId: UUID;
  skillName: string;
  proficiency: SkillProficiency;
  verified: boolean;
}
