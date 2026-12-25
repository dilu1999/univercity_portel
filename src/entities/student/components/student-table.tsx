"use client";

import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@/src/shared/components";
import { useStudents, useVerifyStudent } from "../hooks/use-students";
import type { Student } from "../types/student.types";

export function StudentTable({
  universityId,
  showVerifyAction = false,
}: {
  universityId?: string;
  showVerifyAction?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useStudents({
    search,
    status,
    page,
    universityId,
  });
  const verifyMutation = useVerifyStudent();

  const columns: ColumnDef<Student>[] = [
    {
      key: "student",
      header: "Student",
      cell: (s) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={s.fullName} className="h-8 w-8" />
          <div>
            <p className="font-medium text-foreground">{s.fullName}</p>
            <p className="text-xs text-muted-foreground">{s.studentNumber}</p>
          </div>
        </div>
      ),
    },
    {
      key: "gpa",
      header: "GPA",
      cell: (s) => (
        <span className="font-medium text-foreground">{s.gpa.toFixed(2)}</span>
      ),
    },
    {
      key: "grad",
      header: "Graduation",
      cell: (s) => (
        <span className="text-xs text-muted-foreground">{s.graduationYear}</span>
      ),
    },
    {
      key: "skills",
      header: "Skills",
      cell: (s) => (
        <div className="flex flex-wrap gap-1">
          {s.skills.slice(0, 2).map((sk) => (
            <Badge key={sk} variant="secondary">
              {sk}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "consent",
      header: "Consent",
      cell: (s) => (
        <Badge variant={s.consentGranted ? "success" : "warning"}>
          {s.consentGranted ? "Granted" : "Pending"}
        </Badge>
      ),
    },
    {
      key: "verification",
      header: "Verification",
      cell: (s) => <StatusBadge status={s.verificationStatus} />,
    },
    ...(showVerifyAction
      ? [
          {
            key: "actions",
            header: "Action",
            cell: (s: Student) =>
              s.verificationStatus !== "VERIFIED" ? (
                <Button
                  size="xs"
                  onClick={() =>
                    verifyMutation.mutate({
                      id: s.id,
                      verificationStatus: "VERIFIED",
                    })
                  }
                  disabled={verifyMutation.isPending}
                >
                  Verify
                </Button>
              ) : (
                <span className="text-xs text-muted-foreground">Approved</span>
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
      searchPlaceholder="Search students by name, ID, or skill..."
      searchValue={search}
      onSearchChange={(v) => {
        setSearch(v);
        setPage(1);
      }}
      filterValue={status}
      onFilterChange={(v) => {
        setStatus(v);
        setPage(1);
      }}
      filterOptions={[
        { label: "Verified", value: "VERIFIED" },
        { label: "Pending Verification", value: "PENDING_VERIFICATION" },
        { label: "Rejected", value: "REJECTED" },
      ]}
      page={page}
      pageSize={data?.pageSize ?? 10}
      total={data?.total ?? 0}
      onPageChange={setPage}
    />
  );
}
