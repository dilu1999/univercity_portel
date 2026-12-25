import { mockVacancies } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type { CreateVacancyInput, Vacancy } from "../types/vacancy.types";

let localVacancies = [...mockVacancies];

export const vacancyApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<Vacancy>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Vacancy>>("/vacancies", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localVacancies.filter((v) => {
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
    const now = new Date().toISOString();
    const record: Vacancy = {
      id: generateMockId("vac"),
      ...input,
      applicantCount: 0,
      status: "OPEN",
      createdAt: now,
      updatedAt: now,
    };
    localVacancies = [record, ...localVacancies];
    return record;
  },
};
