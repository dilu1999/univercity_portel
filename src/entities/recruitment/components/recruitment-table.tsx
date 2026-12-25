"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@/src/shared/components";
import { useRecruitments, useUpdateRecruitmentStage } from "../hooks/use-recruitments";
import type { Recruitment } from "../types/recruitment.types";

export function RecruitmentTable({ allowStageActions = false }: { allowStageActions?: boolean }) {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useRecruitments({ search });
  const stageMutation = useUpdateRecruitmentStage();

  const columns: ColumnDef<Recruitment>[] = [
    {
      key: "candidate",
      header: "Candidate",
      cell: (r) => (
        <div>
          <p className="font-medium text-foreground">{r.studentName}</p>
          <p className="text-xs text-muted-foreground">{r.vacancyTitle}</p>
        </div>
      ),
    },
    {
      key: "match",
      header: "Match",
      cell: (r) => <Badge variant="info">{r.matchScore}%</Badge>,
    },
    {
      key: "consent",
      header: "Consent",
      cell: (r) => (
        <Badge variant={r.consentVerified ? "success" : "warning"}>
          {r.consentVerified ? "Verified" : "Pending"}
        </Badge>
      ),
    },
    {
      key: "stage",
      header: "Stage",
      cell: (r) => <StatusBadge status={r.stage} />,
    },
    ...(allowStageActions
      ? [
          {
            key: "actions",
            header: "Actions",
            cell: (r: Recruitment) => (
              <div className="flex gap-1.5">
                {r.stage !== "SHORTLISTED" && r.stage !== "SELECTED" ? (
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() =>
                      stageMutation.mutate({ id: r.id, stage: "SHORTLISTED" })
                    }
                  >
                    Shortlist
                  </Button>
                ) : null}
                {r.stage !== "INTERVIEWING" && r.stage !== "SELECTED" ? (
                  <Button
                    size="xs"
                    onClick={() =>
                      stageMutation.mutate({ id: r.id, stage: "INTERVIEWING" })
                    }
                  >
                    Interview
                  </Button>
                ) : null}
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search candidate or vacancy..."
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
