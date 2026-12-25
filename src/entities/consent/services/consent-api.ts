import { mockConsents } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import type { Consent, ConsentStatus } from "../types/consent.types";

let localConsents = [...mockConsents];

export const consentApi = {
  async list(studentId?: UUID): Promise<Consent[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Consent[]>("/consents", { params: { studentId } });
    }
    return studentId
      ? localConsents.filter((c) => c.studentId === studentId)
      : [...localConsents];
  },

  async updateStatus(id: UUID, status: ConsentStatus): Promise<Consent | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Consent>(`/consents/${id}`, { status });
    }
    const now = new Date().toISOString();
    localConsents = localConsents.map((c) =>
      c.id === id
        ? {
            ...c,
            status,
            grantedAt: status === "GRANTED" ? now : c.grantedAt,
            withdrawnAt: status === "WITHDRAWN" ? now : c.withdrawnAt,
            updatedAt: now,
          }
        : c,
    );
    return localConsents.find((c) => c.id === id) ?? null;
  },
};
