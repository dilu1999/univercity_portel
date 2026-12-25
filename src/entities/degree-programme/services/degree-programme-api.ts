import { mockDegreeProgrammes } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateDegreeProgrammeInput,
  DegreeProgramme,
} from "../types/degree-programme.types";

let localProgrammes = [...mockDegreeProgrammes];

export const degreeProgrammeApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<DegreeProgramme>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<DegreeProgramme>>(
        "/degree-programmes",
        {
          params: params as Record<string, string | number | undefined>,
        },
      );
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localProgrammes.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q);
      const matchesTenant =
        !params.universityId || p.universityId === params.universityId;
      return matchesSearch && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async create(input: CreateDegreeProgrammeInput): Promise<DegreeProgramme> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<DegreeProgramme>("/degree-programmes", input);
    }
    const now = new Date().toISOString();
    const record: DegreeProgramme = {
      id: generateMockId("deg"),
      ...input,
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    localProgrammes = [record, ...localProgrammes];
    return record;
  },
};
