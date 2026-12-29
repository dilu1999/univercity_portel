import type { BaseEntity } from "@/src/shared/types";

export type EmploymentType = "INTERNSHIP" | "FULL_TIME" | "PART_TIME" | "CONTRACT";
export type VacancyStatus =
  | "PENDING_APPROVAL"
  | "OPEN"
  | "REJECTED"
  | "DRAFT"
  | "PAUSED"
  | "CLOSED";

export interface ScreeningQuestion {
  id: string;
  question: string;
  type: "YES_NO" | "TEXT";
  required: boolean;
}

export interface Vacancy extends BaseEntity {
  title: string;
  companyName: string;
  location: string;
  employmentType: EmploymentType;
  description: string;
  requiredSkills: string[];
  screeningQuestions?: ScreeningQuestion[];
  minGpa: number;
  deadline: string;
  applicantCount: number;
  approvedAt?: string | null;
  approvedBy?: string | null;
  rejectionReason?: string | null;
  status: VacancyStatus;
}

export interface CreateVacancyInput {
  title: string;
  companyName: string;
  location: string;
  employmentType: EmploymentType;
  description: string;
  requiredSkills: string[];
  screeningQuestions?: ScreeningQuestion[];
  minGpa: number;
  deadline: string;
}
