import { mockInterviews } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import { generateMockId } from "@/src/shared/utils";
import type { CreateInterviewInput, Interview } from "../types/interview.types";

let localInterviews = [...mockInterviews];

export const interviewApi = {
  async list(): Promise<Interview[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Interview[]>("/interviews");
    }
    return [...localInterviews];
  },

  async create(input: CreateInterviewInput): Promise<Interview> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Interview>("/interviews", input);
    }
    const now = new Date().toISOString();
    const record: Interview = {
      id: generateMockId("int"),
      ...input,
      result: "PENDING",
      feedback: null,
      status: "SCHEDULED",
      createdAt: now,
      updatedAt: now,
    };
    localInterviews = [record, ...localInterviews];
    return record;
  },
};
