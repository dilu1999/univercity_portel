import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type StudentVerificationStatus =
  | "VERIFIED"
  | "PENDING_VERIFICATION"
  | "REJECTED";
export type StudentAccountStatus = "ACTIVE" | "PENDING" | "SUSPENDED" | "GRADUATED";

export interface CareerPreferences {
  roles: string[];
  locations: string[];
  employmentTypes: ("INTERNSHIP" | "FULL_TIME" | "PART_TIME" | "CONTRACT")[];
}

export interface Student extends TenantScopedEntity {
  facultyId: UUID;
  departmentId: UUID;
  degreeProgrammeId: UUID;
  studentNumber: string;
  fullName: string;
  email: string;
  gpa: number;
  graduationYear: number;
  skills: string[];
  careerPreferences: CareerPreferences;
  verificationStatus: StudentVerificationStatus;
  consentGranted: boolean;
  status: StudentAccountStatus;
}

export interface CreateStudentInput {
  universityId: UUID;
  facultyId: UUID;
  departmentId: UUID;
  degreeProgrammeId: UUID;
  studentNumber: string;
  fullName: string;
  email: string;
  gpa: number;
  graduationYear: number;
  skills?: string[];
}

export interface UpdateStudentInput {
  fullName?: string;
  email?: string;
  gpa?: number;
  graduationYear?: number;
  skills?: string[];
  careerPreferences?: CareerPreferences;
}
