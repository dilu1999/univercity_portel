import { mockCertifications } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import type { Certification } from "../types/certification.types";

export const certificationApi = {
  async list(studentId?: UUID): Promise<Certification[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Certification[]>("/certifications", {
        params: { studentId },
      });
    }
    return studentId
      ? mockCertifications.filter((c) => c.studentId === studentId)
      : [...mockCertifications];
  },
};
