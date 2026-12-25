import { mockDepartments } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateDepartmentInput,
  Department,
} from "../types/department.types";

let localDepartments = [...mockDepartments];

export const departmentApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<Department>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Department>>("/departments", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localDepartments.filter((d) => {
      const matchesSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q);
      const matchesTenant =
        !params.universityId || d.universityId === params.universityId;
      return matchesSearch && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async create(input: CreateDepartmentInput): Promise<Department> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Department>("/departments", input);
    }
    const now = new Date().toISOString();
    const record: Department = {
      id: generateMockId("dep"),
      ...input,
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    localDepartments = [record, ...localDepartments];
    return record;
  },
};
