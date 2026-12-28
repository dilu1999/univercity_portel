import { mockStudents } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type {
  CreateStudentInput,
  Student,
  StudentVerificationStatus,
  UpdateStudentInput,
} from "../types/student.types";

const STUDENTS_STORAGE_KEY = "utc_mock_students_v1";

function loadLocalStudents(): Student[] {
  if (typeof window === "undefined") return [...mockStudents];
  try {
    const raw = window.localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (!raw) return [...mockStudents];
    const parsed = JSON.parse(raw) as Student[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...mockStudents];
  } catch {
    return [...mockStudents];
  }
}

function saveLocalStudents(items: Student[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted contexts.
  }
}

export const studentApi = {
  async list(
    params: ListQueryParams & { minGpa?: number; skill?: string } = {},
  ): Promise<PaginatedResponse<Student>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<Student>>("/students", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const items = loadLocalStudents();
    const q = params.search?.toLowerCase().trim() ?? "";
    const skillQ = params.skill?.toLowerCase().trim() ?? "";
    const filtered = items.filter((s) => {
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
    return loadLocalStudents().find((s) => s.id === id) ?? null;
  },

  async create(input: CreateStudentInput): Promise<Student> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<Student>("/students", input);
    }
    const items = loadLocalStudents();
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
    saveLocalStudents([record, ...items]);
    return record;
  },

  async update(id: UUID, input: UpdateStudentInput): Promise<Student | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.patch<Student>(`/students/${id}`, input);
    }
    const items = loadLocalStudents();
    let updated: Student | null = null;
    const next = items.map((s) => {
      if (s.id !== id) return s;
      updated = {
        ...s,
        ...input,
        careerPreferences: input.careerPreferences
          ? {
              ...s.careerPreferences,
              ...input.careerPreferences,
            }
          : s.careerPreferences,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    });
    saveLocalStudents(next);
    return updated;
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
    const items = loadLocalStudents();
    const next: Student[] = items.map((s) =>
      s.id === id
        ? {
            ...s,
            verificationStatus,
            status:
              verificationStatus === "VERIFIED"
                ? ("ACTIVE" as const)
                : ("PENDING" as const),
            updatedAt: new Date().toISOString(),
          }
        : s,
    );
    saveLocalStudents(next);
    return next.find((s) => s.id === id) ?? null;
  },
};
