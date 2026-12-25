"use client";

import { useState } from "react";
import { Badge, DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { useDegreeProgrammes } from "../hooks/use-degree-programmes";
import type { DegreeProgramme } from "../types/degree-programme.types";

const columns: ColumnDef<DegreeProgramme>[] = [
  {
    key: "title",
    header: "Programme",
    cell: (p) => (
      <div>
        <p className="font-medium text-foreground">{p.title}</p>
        <p className="text-xs text-muted-foreground">Code: {p.code}</p>
      </div>
    ),
  },
  {
    key: "level",
    header: "Level",
    cell: (p) => <Badge variant="secondary">{p.level}</Badge>,
  },
  {
    key: "duration",
    header: "Duration",
    cell: (p) => (
      <span className="text-xs text-muted-foreground">
        {p.durationYears} yrs • {p.credits} credits
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (p) => <StatusBadge status={p.status} />,
  },
];

export function DegreeProgrammeTable({ universityId }: { universityId?: string }) {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useDegreeProgrammes({ search, universityId });

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search degree programmes..."
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
