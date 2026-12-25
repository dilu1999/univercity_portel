"use client";

import { useState } from "react";
import { Building2, Globe, Mail } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@/src/shared/components";
import { useUniversities, useVerifyUniversity } from "../hooks/use-universities";
import type { University } from "../types/university.types";

export function UniversityCard({ university }: { university: University }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <CardTitle>{university.name}</CardTitle>
            <p className="text-xs text-muted-foreground">
              {university.code} • {university.city}, {university.country}
            </p>
          </div>
        </div>
        <StatusBadge status={university.verificationStatus} />
      </CardHeader>
      <CardContent className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5" />
          <span>{university.contactEmail}</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="h-3.5 w-3.5" />
          <span>{university.website}</span>
        </div>
        <div className="flex items-center justify-between pt-2">
          <Badge variant="outline">Reg: {university.registrationNumber}</Badge>
          <span className="font-medium text-foreground">
            {university.activeStudentCount.toLocaleString()} students
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function UniversityTable({ showVerifyAction = false }: { showVerifyAction?: boolean }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const { data, isLoading } = useUniversities({ search, status });
  const verifyMutation = useVerifyUniversity();

  const columns: ColumnDef<University>[] = [
    {
      key: "name",
      header: "University",
      cell: (u) => (
        <div>
          <p className="font-medium text-foreground">{u.name}</p>
          <p className="text-xs text-muted-foreground">
            {u.code} • {u.registrationNumber}
          </p>
        </div>
      ),
    },
    {
      key: "location",
      header: "Location",
      cell: (u) => (
        <span className="text-xs text-muted-foreground">
          {u.city}, {u.country}
        </span>
      ),
    },
    {
      key: "students",
      header: "Students",
      cell: (u) => (
        <span className="font-medium text-foreground">
          {u.activeStudentCount.toLocaleString()}
        </span>
      ),
    },
    {
      key: "verification",
      header: "Verification",
      cell: (u) => <StatusBadge status={u.verificationStatus} />,
    },
    ...(showVerifyAction
      ? [
          {
            key: "actions",
            header: "Actions",
            cell: (u: University) =>
              u.verificationStatus !== "VERIFIED" ? (
                <Button
                  size="xs"
                  onClick={() =>
                    verifyMutation.mutate({
                      id: u.id,
                      verificationStatus: "VERIFIED",
                    })
                  }
                  disabled={verifyMutation.isPending}
                >
                  Verify
                </Button>
              ) : (
                <span className="text-xs text-muted-foreground">Verified</span>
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
      searchPlaceholder="Search universities..."
      searchValue={search}
      onSearchChange={setSearch}
      filterValue={status}
      onFilterChange={setStatus}
      filterOptions={[
        { label: "Verified", value: "VERIFIED" },
        { label: "Pending Verification", value: "PENDING_VERIFICATION" },
        { label: "Rejected", value: "REJECTED" },
      ]}
    />
  );
}
