"use client";

import { useState } from "react";
import { DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { useFaculties } from "../hooks/use-faculties";
import type { Faculty } from "../types/faculty.types";

const columns: ColumnDef<Faculty>[] = [
  {
    key: "name",
    header: "Faculty",
    cell: (f) => (
      <div>
        <p className="font-medium text-foreground">{f.name}</p>
        <p className="text-xs text-muted-foreground">Code: {f.code}</p>
      </div>
    ),
  },
  {
    key: "dean",
    header: "Dean",
    cell: (f) => <span className="text-sm text-muted-foreground">{f.deanName}</span>,
  },
  {
    key: "departments",
    header: "Departments",
    cell: (f) => <span className="font-medium text-foreground">{f.departmentCount}</span>,
  },
  {
    key: "status",
    header: "Status",
    cell: (f) => <StatusBadge status={f.status} />,
  },
];

export function FacultyTable({ universityId }: { universityId?: string }) {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useFaculties({ search, universityId });

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search faculties..."
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
