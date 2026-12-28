import { mockVacancies } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateVacancyInput,
  Vacancy,
  VacancyStatus,
} from "../types/vacancy.types";

const VACANCIES_STORAGE_KEY = "utc_mock_vacancies_v1";

function loadLocalVacancies(): Vacancy[] {
  if (typeof window === "undefined") return [...mockVacancies];
  try {
    const raw = window.localStorage.getItem(VACANCIES_STORAGE_KEY);
    if (!raw) return [...mockVacancies];
    const parsed = JSON.parse(raw) as Vacancy[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...mockVacancies];
  } catch {
    return [...mockVacancies];
  }
}

function saveLocalVacancies(items: Vacancy[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(VACANCIES_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted contexts.
  }
}

export const vacancyApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<Vacancy>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Vacancy>>("/vacancies", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const items = loadLocalVacancies();
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = items.filter((v) => {
      const matchesSearch =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.companyName.toLowerCase().includes(q) ||
        v.requiredSkills.some((sk) => sk.toLowerCase().includes(q));
      const matchesStatus = !params.status || v.status === params.status;
      return matchesSearch && matchesStatus;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async create(input: CreateVacancyInput): Promise<Vacancy> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Vacancy>("/vacancies", input);
    }
    const items = loadLocalVacancies();
    const now = new Date().toISOString();
    const record: Vacancy = {
      id: generateMockId("vac"),
      ...input,
      applicantCount: 0,
      approvedAt: null,
      approvedBy: null,
      rejectionReason: null,
      status: "PENDING_APPROVAL",
      createdAt: now,
      updatedAt: now,
    };
    const next = [record, ...items];
    saveLocalVacancies(next);
    return record;
  },

  async updateStatus(
    id: UUID,
    status: VacancyStatus,
    meta?: { approvedBy?: string; rejectionReason?: string },
  ): Promise<Vacancy | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Vacancy>(`/vacancies/${id}/status`, {
        status,
        ...meta,
      });
    }
    const now = new Date().toISOString();
    const items = loadLocalVacancies();
    let updated: Vacancy | null = null;
    const next = items.map((v) => {
      if (v.id !== id) return v;
      updated = {
        ...v,
        status,
        approvedAt: status === "OPEN" ? now : v.approvedAt ?? null,
        approvedBy:
          status === "OPEN" ? meta?.approvedBy ?? "Platform Admin" : v.approvedBy ?? null,
        rejectionReason:
          status === "REJECTED"
            ? meta?.rejectionReason ?? "Did not meet platform posting criteria."
            : null,
        updatedAt: now,
      };
      return updated;
    });
    saveLocalVacancies(next);
    return updated;
  },

  async incrementApplicantCount(id: UUID): Promise<void> {
    if (!APP_CONFIG.useMockData) return;
    const items = loadLocalVacancies();
    const next = items.map((v) =>
      v.id === id
        ? {
            ...v,
            applicantCount: v.applicantCount + 1,
            updatedAt: new Date().toISOString(),
          }
        : v,
    );
    saveLocalVacancies(next);
  },
};
