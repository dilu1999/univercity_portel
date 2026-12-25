import type { TenantScopedEntity } from "@/src/shared/types";

export interface Faculty extends TenantScopedEntity {
  name: string;
  code: string;
  deanName: string;
  departmentCount: number;
  status: "ACTIVE" | "INACTIVE";
}

export interface CreateFacultyInput {
  universityId: string;
  name: string;
  code: string;
  deanName: string;
}
