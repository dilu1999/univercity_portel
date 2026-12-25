"use client";

import { useState } from "react";
import { Badge, DataTable, type ColumnDef } from "@/src/shared/components";
import { ROLE_LABELS } from "@/src/shared/lib";
import { formatDateTime } from "@/src/shared/utils";
import { useAuditLogs } from "../hooks/use-audit-logs";
import type { AuditLog } from "../types/audit-log.types";

const columns: ColumnDef<AuditLog>[] = [
  {
    key: "timestamp",
    header: "Timestamp",
    cell: (l) => (
      <span className="text-xs text-muted-foreground">
        {formatDateTime(l.timestamp)}
      </span>
    ),
  },
  {
    key: "actor",
    header: "Actor",
    cell: (l) => (
      <div>
        <p className="font-medium text-foreground">{l.actorName}</p>
        <p className="text-xs text-muted-foreground">{ROLE_LABELS[l.actorRole]}</p>
      </div>
    ),
  },
  {
    key: "action",
    header: "Action",
    cell: (l) => <Badge variant="secondary">{l.action}</Badge>,
  },
  {
    key: "resource",
    header: "Resource",
    cell: (l) => (
      <span className="text-xs text-muted-foreground">
        {l.resourceType} ({l.resourceId.slice(0, 12)})
      </span>
    ),
  },
  {
    key: "severity",
    header: "Severity",
    cell: (l) => (
      <Badge
        variant={
          l.severity === "CRITICAL"
            ? "danger"
            : l.severity === "WARNING"
              ? "warning"
              : "info"
        }
      >
        {l.severity}
      </Badge>
    ),
  },
];

export function AuditLogTable() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useAuditLogs({ search });
  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search actor, action, or resource..."
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
