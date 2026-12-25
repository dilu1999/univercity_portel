"use client";

import { Badge, DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { formatDateTime } from "@/src/shared/utils";
import { useInterviews } from "../hooks/use-interviews";
import type { Interview } from "../types/interview.types";

const columns: ColumnDef<Interview>[] = [
  {
    key: "candidate",
    header: "Candidate",
    cell: (i) => (
      <div>
        <p className="font-medium text-foreground">{i.candidateName}</p>
        <p className="text-xs text-muted-foreground">{i.vacancyTitle}</p>
      </div>
    ),
  },
  {
    key: "type",
    header: "Type",
    cell: (i) => <Badge variant="secondary">{i.interviewType}</Badge>,
  },
  {
    key: "date",
    header: "Scheduled",
    cell: (i) => (
      <span className="text-xs text-muted-foreground">
        {formatDateTime(i.scheduledAt)}
      </span>
    ),
  },
  {
    key: "interviewer",
    header: "Interviewer",
    cell: (i) => <span className="text-sm">{i.interviewerName}</span>,
  },
  {
    key: "result",
    header: "Result",
    cell: (i) => <StatusBadge status={i.result} />,
  },
  {
    key: "status",
    header: "Status",
    cell: (i) => <StatusBadge status={i.status} />,
  },
];

export function InterviewTable() {
  const { data = [], isLoading } = useInterviews();
  return <DataTable data={data} columns={columns} isLoading={isLoading} />;
}
