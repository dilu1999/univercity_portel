"use client";

import { useState } from "react";
import { DataTable, type ColumnDef, StatusBadge, Avatar } from "@/src/shared/components";
import { ROLE_LABELS } from "@/src/shared/lib";
import { formatDateTime } from "@/src/shared/utils";
import { useUsers } from "../hooks/use-users";
import type { User } from "../types/user.types";

const columns: ColumnDef<User>[] = [
  {
    key: "user",
    header: "User",
    cell: (u) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={u.fullName} className="h-8 w-8" />
        <div>
          <p className="font-medium text-foreground">{u.fullName}</p>
          <p className="text-xs text-muted-foreground">{u.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "role",
    header: "Role",
    cell: (u) => (
      <span className="text-xs font-medium text-foreground">
        {ROLE_LABELS[u.role]}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (u) => <StatusBadge status={u.accountStatus} />,
  },
  {
    key: "lastLogin",
    header: "Last Login",
    cell: (u) => (
      <span className="text-xs text-muted-foreground">
        {formatDateTime(u.lastLoginAt)}
      </span>
    ),
  },
];

export function UserTable({ universityId }: { universityId?: string }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useUsers({ search, status, page, universityId });

  return (
    <DataTable
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      searchPlaceholder="Search users by name, email, or role..."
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
        { label: "Active", value: "ACTIVE" },
        { label: "Invited", value: "INVITED" },
        { label: "Suspended", value: "SUSPENDED" },
      ]}
      page={page}
      pageSize={data?.pageSize ?? 10}
      total={data?.total ?? 0}
      onPageChange={setPage}
    />
  );
}
