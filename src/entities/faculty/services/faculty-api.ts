import { mockFaculties } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type { CreateFacultyInput, Faculty } from "../types/faculty.types";

let localFaculties = [...mockFaculties];

export const facultyApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<Faculty>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Faculty>>("/faculties", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localFaculties.filter((f) => {
      const matchesSearch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.code.toLowerCase().includes(q);
      const matchesTenant =
        !params.universityId || f.universityId === params.universityId;
      return matchesSearch && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async create(input: CreateFacultyInput): Promise<Faculty> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Faculty>("/faculties", input);
    }
    const now = new Date().toISOString();
    const record: Faculty = {
      id: generateMockId("fac"),
      ...input,
      departmentCount: 0,
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    localFaculties = [record, ...localFaculties];
    return record;
  },
};
