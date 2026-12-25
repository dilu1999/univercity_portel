"use client";

import { PageHeader } from "@/src/shared/components";
import { AuditLogTable } from "@/src/entities/audit-log";

export default function AdminAuditLogsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="Immutable security, verification, and administrative event trail."
      />
      <AuditLogTable />
    </div>
  );
}
