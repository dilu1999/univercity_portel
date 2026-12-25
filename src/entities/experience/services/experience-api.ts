import { mockExperiences } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import type { Experience } from "../types/experience.types";

export const experienceApi = {
  async list(studentId?: UUID): Promise<Experience[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Experience[]>("/experiences", {
        params: { studentId },
      });
    }
    return studentId
      ? mockExperiences.filter((e) => e.studentId === studentId)
      : [...mockExperiences];
  },
};
