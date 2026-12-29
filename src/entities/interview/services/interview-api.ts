import { mockInterviews } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import { generateMockId } from "@/src/shared/utils";
import type {
  CreateInterviewInput,
  Interview,
  InterviewResult,
  InterviewStatus,
} from "../types/interview.types";

const INTERVIEWS_STORAGE_KEY = "utc_mock_interviews_v2";

function loadLocalInterviews(): Interview[] {
  if (typeof window === "undefined") return [...mockInterviews];
  try {
    const raw = window.localStorage.getItem(INTERVIEWS_STORAGE_KEY);
    if (!raw) return [...mockInterviews];
    const parsed = JSON.parse(raw) as Interview[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...mockInterviews];
  } catch {
    return [...mockInterviews];
  }
}

function saveLocalInterviews(items: Interview[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(INTERVIEWS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export const interviewApi = {
  async list(): Promise<Interview[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Interview[]>("/interviews");
    }
    return loadLocalInterviews();
  },

  async create(input: CreateInterviewInput): Promise<Interview> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Interview>("/interviews", input);
    }
    const items = loadLocalInterviews();
    const now = new Date().toISOString();
    const record: Interview = {
      id: generateMockId("int"),
      ...input,
      result: "PENDING",
      feedback: null,
      minutes: null,
      documents: [],
      status: "SCHEDULED",
      createdAt: now,
      updatedAt: now,
    };
    saveLocalInterviews([record, ...items]);
    return record;
  },

  async updateNotes(
    id: UUID,
    patch: {
      minutes?: string;
      result?: InterviewResult;
      status?: InterviewStatus;
      documents?: string[];
    },
  ): Promise<Interview | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Interview>(`/interviews/${id}/notes`, patch);
    }
    const items = loadLocalInterviews();
    let updated: Interview | null = null;
    const next = items.map((item) => {
      if (item.id !== id) return item;
      updated = {
        ...item,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    });
    saveLocalInterviews(next);
    return updated;
  },
};
