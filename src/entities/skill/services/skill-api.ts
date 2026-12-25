import { mockSkills, mockStudentSkills } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import type { Skill, StudentSkill } from "../types/skill.types";

export const skillApi = {
  async listCatalog(): Promise<Skill[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Skill[]>("/skills");
    }
    return [...mockSkills];
  },
  async listStudentSkills(studentId?: UUID): Promise<StudentSkill[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<StudentSkill[]>("/student-skills", {
        params: { studentId },
      });
    }
    return studentId
      ? mockStudentSkills.filter((s) => s.studentId === studentId)
      : [...mockStudentSkills];
  },
};
