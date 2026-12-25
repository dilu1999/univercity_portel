"use client";

import { useState } from "react";
import { DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { useDepartments } from "../hooks/use-departments";
import type { Department } from "../types/department.types";

const columns: ColumnDef<Department>[] = [
  {
    key: "name",
    header: "Department",
    cell: (d) => (
      <div>
        <p className="font-medium text-foreground">{d.name}</p>
        <p className="text-xs text-muted-foreground">Code: {d.code}</p>
      </div>
    ),
  },
  {
    key: "head",
    header: "Head of Department",
    cell: (d) => <span className="text-sm text-muted-foreground">{d.headName}</span>,
  },
  {
    key: "status",
    header: "Status",
    cell: (d) => <StatusBadge status={d.status} />,
  },
];

export function DepartmentTable({ universityId }: { universityId?: string }) {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useDepartments({ search, universityId });

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search departments..."
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
