"use client";

import { useState } from "react";
import { Badge, DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { useVacancies } from "../hooks/use-vacancies";
import type { Vacancy } from "../types/vacancy.types";

const columns: ColumnDef<Vacancy>[] = [
  {
    key: "title",
    header: "Vacancy",
    cell: (v) => (
      <div>
        <p className="font-medium text-foreground">{v.title}</p>
        <p className="text-xs text-muted-foreground">
          {v.companyName} • {v.location}
        </p>
      </div>
    ),
  },
  {
    key: "type",
    header: "Type",
    cell: (v) => <Badge variant="secondary">{v.employmentType}</Badge>,
  },
  {
    key: "minGpa",
    header: "Min GPA",
    cell: (v) => <span className="text-xs font-medium">{v.minGpa.toFixed(1)}</span>,
  },
  {
    key: "applicants",
    header: "Applicants",
    cell: (v) => <span className="font-medium">{v.applicantCount}</span>,
  },
  {
    key: "deadline",
    header: "Deadline",
    cell: (v) => <span className="text-xs text-muted-foreground">{formatDate(v.deadline)}</span>,
  },
  {
    key: "status",
    header: "Status",
    cell: (v) => <StatusBadge status={v.status} />,
  },
];

export function VacancyTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const { data, isLoading } = useVacancies({ search, status });

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search vacancies by title, company, or skill..."
      searchValue={search}
      onSearchChange={setSearch}
      filterValue={status}
      onFilterChange={setStatus}
      filterOptions={[
        { label: "Pending Approval", value: "PENDING_APPROVAL" },
        { label: "Open (Approved)", value: "OPEN" },
        { label: "Rejected", value: "REJECTED" },
        { label: "Draft", value: "DRAFT" },
        { label: "Closed", value: "CLOSED" },
      ]}
    />
  );
}
