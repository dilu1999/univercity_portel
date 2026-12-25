import { mockRecruitments } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { paginate } from "@/src/shared/utils";
import type { Recruitment, RecruitmentStage } from "../types/recruitment.types";

let localRecruitments = [...mockRecruitments];

export const recruitmentApi = {
  async list(
    params: ListQueryParams & { stage?: RecruitmentStage } = {},
  ): Promise<PaginatedResponse<Recruitment>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Recruitment>>("/recruitments", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localRecruitments.filter((r) => {
      const matchesSearch =
        !q ||
        r.studentName.toLowerCase().includes(q) ||
        r.vacancyTitle.toLowerCase().includes(q);
      const matchesStage = !params.stage || r.stage === params.stage;
      const matchesTenant =
        !params.universityId || r.universityId === params.universityId;
      return matchesSearch && matchesStage && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async updateStage(
    id: UUID,
    stage: RecruitmentStage,
  ): Promise<Recruitment | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Recruitment>(`/recruitments/${id}/stage`, {
        stage,
      });
    }
    localRecruitments = localRecruitments.map((r) =>
      r.id === id ? { ...r, stage, updatedAt: new Date().toISOString() } : r,
    );
    return localRecruitments.find((r) => r.id === id) ?? null;
  },
};
