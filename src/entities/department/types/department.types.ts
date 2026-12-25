import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export interface Department extends TenantScopedEntity {
  facultyId: UUID;
  name: string;
  code: string;
  headName: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface CreateDepartmentInput {
  universityId: UUID;
  facultyId: UUID;
  name: string;
  code: string;
  headName: string;
}
