"use client";

import { useState } from "react";
import {
  Ban,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  XCircle,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  type BadgeProps,
} from "@/src/shared/components/ui";
import type {
  University,
  UniversityStatus,
} from "../types/university.types";

interface Props {
  universities: University[];
  loading: boolean;
  onView: (university: University) => void;
  onEdit: (university: University) => void;
  onStatusChange: (university: University, status: UniversityStatus) => void;
  onDelete: (university: University) => void;
}

const statusStyles: Record<UniversityStatus, BadgeProps["variant"]> = {
  active: "success",
  pending: "warning",
  suspended: "danger",
  rejected: "danger",
};

const verificationStyles: Record<
  University["verificationStatus"],
  BadgeProps["variant"]
> = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

const subscriptionStyles: Record<
  University["subscriptionStatus"],
  BadgeProps["variant"]
> = {
  active: "success",
  pending: "warning",
  expired: "danger",
  cancelled: "secondary",
};

export function UniversityTable({
  universities,
  loading,
  onView,
  onEdit,
  onStatusChange,
  onDelete,
}: Props) {
  const [page, setPage] = useState(1);
  const [menuId, setMenuId] = useState<string | null>(null);
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(universities.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = universities.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  if (loading) {
    return (
      <div className="space-y-3 p-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-14 animate-pulse rounded-md bg-muted"
          />
        ))}
      </div>
    );
  }

  if (!universities.length) {
    return (
      <div className="flex min-h-60 flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-md border border-border bg-muted/50 text-muted-foreground">
          <Eye size={18} />
        </div>
        <p className="text-sm font-semibold text-foreground">
          No universities found
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Try changing your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5">University</th>
              <th className="px-4 py-2.5">Location</th>
              <th className="px-4 py-2.5">Students</th>
              <th className="px-4 py-2.5">Verification</th>
              <th className="px-4 py-2.5">Subscription</th>
              <th className="px-4 py-2.5">Status</th>
              <th className="px-5 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((university) => (
              <tr
                key={university.id}
                className="border-b border-border last:border-0 hover:bg-muted/30"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={university.shortName}
                      initials={university.shortName.slice(0, 3)}
                      className="h-8 w-8 rounded-md text-[10px]"
                    />
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onView(university)}
                        className="block max-w-[230px] truncate text-left text-[13px] font-semibold text-foreground hover:text-primary"
                      >
                        {university.name}
                      </button>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {university.universityId} · {university.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs text-muted-foreground">
                  {university.city || "—"}, {university.country}
                </td>
                <td className="px-4 py-3.5 text-xs font-semibold text-foreground">
                  {university.studentCount.toLocaleString()}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={verificationStyles[university.verificationStatus]}>
                    {university.verificationStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={subscriptionStyles[university.subscriptionStatus]}>
                    {university.subscriptionStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={statusStyles[university.status]}>
                    {university.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="relative inline-block">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Actions for ${university.name}`}
                      onClick={() =>
                        setMenuId(menuId === university.id ? null : university.id)
                      }
                    >
                      <MoreHorizontal size={16} />
                    </Button>

                    {menuId === university.id ? (
                      <div className="absolute right-0 top-8 z-20 w-48 rounded-md border border-border bg-card p-1 text-left shadow-lg">
                        <MenuItem
                          icon={Eye}
                          label="View details"
                          onClick={() => {
                            setMenuId(null);
                            onView(university);
                          }}
                        />
                        <MenuItem
                          icon={Pencil}
                          label="Edit university"
                          onClick={() => {
                            setMenuId(null);
                            onEdit(university);
                          }}
                        />
                        {university.status === "pending" ? (
                          <MenuItem
                            icon={CheckCircle2}
                            label="Approve university"
                            onClick={() => {
                              setMenuId(null);
                              onStatusChange(university, "active");
                            }}
                          />
                        ) : null}
                        {university.status === "active" ? (
                          <MenuItem
                            icon={Ban}
                            label="Suspend university"
                            onClick={() => {
                              setMenuId(null);
                              onStatusChange(university, "suspended");
                            }}
                          />
                        ) : null}
                        {university.status === "suspended" ||
                        university.status === "rejected" ? (
                          <MenuItem
                            icon={CheckCircle2}
                            label="Reactivate university"
                            onClick={() => {
                              setMenuId(null);
                              onStatusChange(university, "active");
                            }}
                          />
                        ) : null}
                        {university.status === "pending" ? (
                          <MenuItem
                            icon={XCircle}
                            label="Reject registration"
                            onClick={() => {
                              setMenuId(null);
                              onStatusChange(university, "rejected");
                            }}
                          />
                        ) : null}
                        <div className="my-1 border-t border-border" />
                        <MenuItem
                          icon={Trash2}
                          label="Delete university"
                          danger
                          onClick={() => {
                            setMenuId(null);
                            onDelete(university);
                          }}
                        />
                      </div>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
        <p className="text-[11px] text-muted-foreground">
          Showing{" "}
          {universities.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          {" – "}
          {Math.min(currentPage * pageSize, universities.length)} of{" "}
          {universities.length} universities
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="xs"
            disabled={currentPage === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
          >
            <ChevronLeft size={13} /> Previous
          </Button>
          <span className="px-1 text-xs text-muted-foreground">
            {currentPage} / {pageCount}
          </span>
          <Button
            variant="outline"
            size="xs"
            disabled={currentPage === pageCount}
            onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
          >
            Next <ChevronRight size={13} />
          </Button>
        </div>
      </div>
    </>
  );
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger = false,
}: {
  icon: typeof Eye;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-8 w-full items-center gap-2 rounded px-2.5 text-xs font-medium hover:bg-muted ${
        danger ? "text-rose-600" : "text-foreground"
      }`}
    >
      <Icon size={14} />
      {label}
    </button>
  );
}
