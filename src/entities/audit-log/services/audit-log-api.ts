import { mockAuditLogs } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { ListQueryParams, PaginatedResponse } from "@/src/shared/types";
import { paginate } from "@/src/shared/utils";
import type { AuditLog } from "../types/audit-log.types";

export const auditLogApi = {
  async list(
    params: ListQueryParams = {},
  ): Promise<PaginatedResponse<AuditLog>> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<PaginatedResponse<AuditLog>>("/audit-logs", {
        params: params as Record<string, string | number | undefined>,
      });
    }
    const q = params.search?.toLowerCase().trim() ?? "";
    const filtered = mockAuditLogs.filter((log) => {
      return (
        !q ||
        log.actorName.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.resourceType.toLowerCase().includes(q)
      );
    });
    return paginate(filtered, params.page, params.pageSize);
  },
};
