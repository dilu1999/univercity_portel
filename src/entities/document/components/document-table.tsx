"use client";

import { Lock } from "lucide-react";
import { Badge, DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { formatFileSize } from "@/src/shared/utils";
import { useDocuments } from "../hooks/use-documents";
import type { StudentDocument } from "../types/document.types";

const columns: ColumnDef<StudentDocument>[] = [
  {
    key: "title",
    header: "Document",
    cell: (d) => (
      <div>
        <p className="font-medium text-foreground">{d.title}</p>
        <p className="text-xs text-muted-foreground">
          {d.fileName} • {formatFileSize(d.fileSizeBytes)}
        </p>
      </div>
    ),
  },
  {
    key: "type",
    header: "Type",
    cell: (d) => <Badge variant="secondary">{d.documentType}</Badge>,
  },
  {
    key: "access",
    header: "Privacy",
    cell: (d) => (
      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
        <Lock className="h-3 w-3" />
        {d.accessLevel.replaceAll("_", " ")}
      </span>
    ),
  },
  {
    key: "status",
    header: "Upload Status",
    cell: (d) => <StatusBadge status={d.uploadStatus} />,
  },
];

export function DocumentTable({ studentId }: { studentId?: string }) {
  const { data = [], isLoading } = useDocuments(studentId);
  return (
    <DataTable
      data={data}
      columns={columns}
      isLoading={isLoading}
      emptyTitle="No documents uploaded"
      emptyDescription="Upload your CV, academic transcript, or certificates securely."
    />
  );
}
