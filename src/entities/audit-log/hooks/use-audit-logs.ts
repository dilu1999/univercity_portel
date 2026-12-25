"use client";

import { useQuery } from "@tanstack/react-query";
import type { ListQueryParams } from "@/src/shared/types";
import { auditLogApi } from "../services/audit-log-api";

export function useAuditLogs(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: ["audit-logs", params],
    queryFn: () => auditLogApi.list(params),
  });
}
