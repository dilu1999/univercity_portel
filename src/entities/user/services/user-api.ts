import { mockUsers } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse, UUID } from "@/src/shared/types";
import { generateMockId, paginate } from "@/src/shared/utils";
import type { CreateUserInput, User } from "../types/user.types";

let localUsers = [...mockUsers];

export const userApi = {
  async list(params: ListQueryParams = {}): Promise<PaginatedResponse<User>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<User>>("/users", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = localUsers.filter((u) => {
      const matchesSearch =
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q);
      const matchesStatus = !params.status || u.accountStatus === params.status;
      const matchesTenant =
        !params.universityId || u.universityId === params.universityId;
      return matchesSearch && matchesStatus && matchesTenant;
    });
    return paginate(filtered, params.page, params.pageSize);
  },

  async getById(id: UUID): Promise<User | null> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<User>(`/users/${id}`);
    }
    return localUsers.find((u) => u.id === id) ?? null;
  },

  async create(input: CreateUserInput): Promise<User> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<User>("/users", input);
    }
    const now = new Date().toISOString();
    const record: User = {
      id: generateMockId("usr"),
      fullName: input.fullName,
      email: input.email,
      role: input.role,
      permissions: [],
      universityId: input.universityId ?? null,
      accountStatus: input.accountStatus ?? "ACTIVE",
      lastLoginAt: null,
      status: input.accountStatus ?? "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    localUsers = [record, ...localUsers];
    return record;
  },
};
