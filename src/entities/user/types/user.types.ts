import type {
  BaseEntity,
  Permission,
  UUID,
  UserRole,
} from "@/src/shared/types";

export type AccountStatus = "ACTIVE" | "INVITED" | "SUSPENDED" | "INACTIVE";

export interface User extends BaseEntity {
  fullName: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  universityId: UUID | null;
  accountStatus: AccountStatus;
  lastLoginAt: string | null;
  status: AccountStatus;
}

export interface CreateUserInput {
  fullName: string;
  email: string;
  role: UserRole;
  universityId?: UUID | null;
  accountStatus?: AccountStatus;
}
