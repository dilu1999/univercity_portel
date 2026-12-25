import { mockUniversities } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateUniversityInput,
  University,
  UniversityVerificationStatus,
} from "../types/university.types";

let localUniversities = [...mockUniversities];

export const universityApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<University>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<University>>("/universities", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localUniversities.filter((u) => {
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.code.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q);
      const matchesStatus =
        !params.status ||
        u.status === params.status ||
        u.verificationStatus === params.status;
      return matchesSearch && matchesStatus;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async getById(id: UUID): Promise<University | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<University>(`/universities/${id}`);
    }
    return localUniversities.find((u) => u.id === id) ?? null;
  },

  async create(input: CreateUniversityInput): Promise<University> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<University>("/universities", input);
    }
    const now = new Date().toISOString();
    const record: University = {
      id: generateMockId("uni"),
      ...input,
      verificationStatus: "PENDING_VERIFICATION",
      subscriptionId: null,
      activeStudentCount: 0,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
    };
    localUniversities = [record, ...localUniversities];
    return record;
  },

  async updateVerification(
    id: UUID,
    verificationStatus: UniversityVerificationStatus,
  ): Promise<University | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<University>(`/universities/${id}/verification`, {
        verificationStatus,
      });
    }
    localUniversities = localUniversities.map((u) =>
      u.id === id
        ? {
            ...u,
            verificationStatus,
            status: verificationStatus === "VERIFIED" ? "ACTIVE" : "PENDING",
            updatedAt: new Date().toISOString(),
          }
        : u,
    );
    return localUniversities.find((u) => u.id === id) ?? null;
  },
};
