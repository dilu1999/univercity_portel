export type UUID = string;
export type ISODateString = string;

export type PortalType = "admin" | "university" | "student" | "company" | "supervisor";

export type UserRole =
  | "PLATFORM_ADMIN"
  | "PLATFORM_SUPPORT"
  | "UNIVERSITY_ADMIN"
  | "UNIVERSITY_COORDINATOR"
  | "FACULTY_ADVISOR"
  | "STUDENT"
  | "COMPANY_ADMIN"
  | "COMPANY_HR"
  | "SUPERVISOR";

export type Permission =
  | "users:read"
  | "users:write"
  | "universities:read"
  | "universities:write"
  | "universities:verify"
  | "academics:read"
  | "academics:write"
  | "students:read"
  | "students:write"
  | "students:verify"
  | "students:import"
  | "documents:read"
  | "documents:write"
  | "vacancies:read"
  | "vacancies:write"
  | "recruitment:read"
  | "recruitment:write"
  | "interviews:read"
  | "interviews:write"
  | "subscriptions:read"
  | "subscriptions:write"
  | "payments:read"
  | "payments:write"
  | "consents:read"
  | "consents:write"
  | "notifications:read"
  | "audit:read"
  | "reports:read";

export interface BaseEntity {
  id: UUID;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface TenantScopedEntity extends BaseEntity {
  universityId: UUID;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  requestId?: string;
}

export interface ApiErrorPayload {
  status: number;
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ListQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  universityId?: UUID;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
  description?: string;
}
