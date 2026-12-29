import { mockRecruitments } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import { vacancyApi } from "@/src/entities/vacancy/services/vacancy-api";
import type { Recruitment, RecruitmentStage } from "../types/recruitment.types";

const RECRUITMENT_STORAGE_KEY = "utc_mock_recruitments_v2";

function loadLocalRecruitments(): Recruitment[] {
  if (typeof window === "undefined") return [...mockRecruitments];
  try {
    const raw = window.localStorage.getItem(RECRUITMENT_STORAGE_KEY);
    if (!raw) return [...mockRecruitments];
    const parsed = JSON.parse(raw) as Recruitment[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...mockRecruitments];
  } catch {
    return [...mockRecruitments];
  }
}

function saveLocalRecruitments(items: Recruitment[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(RECRUITMENT_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

export interface ApplyToVacancyInput {
  universityId: UUID;
  vacancyId: UUID;
  vacancyTitle: string;
  studentId: UUID;
  studentName: string;
  matchScore?: number;
  consentVerified: boolean;
}

export const recruitmentApi = {
  async list(
    params: ListQueryParams & { stage?: RecruitmentStage; studentId?: UUID } = {},
  ): Promise<PaginatedResponse<Recruitment>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Recruitment>>("/recruitments", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const items = loadLocalRecruitments();
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = items.filter((r) => {
      const matchesSearch =
        !q ||
        r.studentName.toLowerCase().includes(q) ||
        r.vacancyTitle.toLowerCase().includes(q);
      const matchesStage = !params.stage || r.stage === params.stage;
      const matchesStudent = !params.studentId || r.studentId === params.studentId;
      const matchesTenant =
        !params.universityId || r.universityId === params.universityId;
      return matchesSearch && matchesStage && matchesStudent && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async apply(input: ApplyToVacancyInput): Promise<Recruitment> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Recruitment>("/recruitments/apply", input);
    }
    const items = loadLocalRecruitments();
    const existing = items.find(
      (r) =>
        r.vacancyId === input.vacancyId && r.studentId === input.studentId,
    );
    if (existing) return existing;

    const now = new Date().toISOString();
    const record: Recruitment = {
      id: generateMockId("rec"),
      universityId: input.universityId,
      vacancyId: input.vacancyId,
      vacancyTitle: input.vacancyTitle,
      studentId: input.studentId,
      studentName: input.studentName,
      matchScore: input.matchScore ?? 86,
      stage: "SUBMITTED",
      consentVerified: input.consentVerified,
      interviewId: null,
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    const next = [record, ...items];
    saveLocalRecruitments(next);
    await vacancyApi.incrementApplicantCount(input.vacancyId);
    return record;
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
    const items = loadLocalRecruitments();
    const next = items.map((r) =>
      r.id === id ? { ...r, stage, updatedAt: new Date().toISOString() } : r,
    );
    saveLocalRecruitments(next);
    return next.find((r) => r.id === id) ?? null;
  },
};
