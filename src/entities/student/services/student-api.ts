import { mockStudents } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateStudentInput,
  Student,
  StudentVerificationStatus,
} from "../types/student.types";

let localStudents = [...mockStudents];

export const studentApi = {
  async list(
    params: ListQueryParams & { minGpa?: number; skill?: string } = {},
  ): Promise<PaginatedResponse<Student>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Student>>("/students", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const skillQ = params.skill?.toLowerCase().trim() ?? "";
    const filtered = localStudents.filter((s) => {
      const matchesSearch =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.studentNumber.toLowerCase().includes(q) ||
        s.skills.some((sk) => sk.toLowerCase().includes(q));
      const matchesStatus =
        !params.status ||
        s.status === params.status ||
        s.verificationStatus === params.status;
      const matchesTenant =
        !params.universityId || s.universityId === params.universityId;
      const matchesGpa =
        params.minGpa === undefined || s.gpa >= params.minGpa;
      const matchesSkill =
        !skillQ || s.skills.some((sk) => sk.toLowerCase().includes(skillQ));
      return (
        matchesSearch &&
        matchesStatus &&
        matchesTenant &&
        matchesGpa &&
        matchesSkill
      );
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async getById(id: UUID): Promise<Student | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Student>(`/students/${id}`);
    }
    return localStudents.find((s) => s.id === id) ?? null;
  },

  async create(input: CreateStudentInput): Promise<Student> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Student>("/students", input);
    }
    const now = new Date().toISOString();
    const record: Student = {
      id: generateMockId("stu"),
      ...input,
      skills: input.skills ?? [],
      careerPreferences: {
        roles: [],
        locations: [],
        employmentTypes: ["INTERNSHIP"],
      },
      verificationStatus: "PENDING_VERIFICATION",
      consentGranted: false,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
    };
    localStudents = [record, ...localStudents];
    return record;
  },

  async updateVerification(
    id: UUID,
    verificationStatus: StudentVerificationStatus,
  ): Promise<Student | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Student>(`/students/${id}/verification`, {
        verificationStatus,
      });
    }
    localStudents = localStudents.map((s) =>
      s.id === id
        ? {
            ...s,
            verificationStatus,
            status: verificationStatus === "VERIFIED" ? "ACTIVE" : "PENDING",
            updatedAt: new Date().toISOString(),
          }
        : s,
    );
    return localStudents.find((s) => s.id === id) ?? null;
  },
};
