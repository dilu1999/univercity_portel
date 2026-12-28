"use client";

import { useMemo, useState } from "react";
import {
  Ban,
  Building2,
  CheckCircle2,
  Clock3,
  Download,
  GraduationCap,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  ConfirmDialog,
  PageHeader,
} from "@/src/shared/components";
import {
  UniversityDetailsDialog,
  UniversityFormDialog,
  UniversityTable,
  useUniversities,
  type CreateUniversityInput,
  type University,
  type UniversityStatus,
} from "@/src/entities/university";

interface PendingConfirm {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  onConfirm: () => Promise<void>;
}

export default function UniversitiesPage() {
  const {
    universities,
    filters,
    setFilters,
    stats,
    loading,
    error,
    refresh,
    create,
    update,
    updateStatus,
    remove,
  } = useUniversities();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<University | null>(null);
  const [viewing, setViewing] = useState<University | null>(null);
  const [actionError, setActionError] = useState("");
  const [confirmState, setConfirmState] = useState<PendingConfirm | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const statCards = useMemo(
    () => [
      {
        label: "Total Universities",
        value: stats.total,
        icon: Building2,
        color: "bg-blue-50 text-blue-700",
      },
      {
        label: "Active Universities",
        value: stats.active,
        icon: CheckCircle2,
        color: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Pending Approvals",
        value: stats.pending,
        icon: Clock3,
        color: "bg-amber-50 text-amber-700",
      },
      {
        label: "Suspended",
        value: stats.suspended,
        icon: Ban,
        color: "bg-rose-50 text-rose-700",
      },
    ],
    [stats],
  );

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(university: University) {
    setEditing(university);
    setFormOpen(true);
  }

  async function handleSave(data: CreateUniversityInput) {
    setActionError("");
    if (editing) {
      await update(editing.id, data);
    } else {
      await create(data);
    }
  }

  function handleStatusChange(university: University, status: UniversityStatus) {
    const config: Record<
      UniversityStatus,
      { title: string; description: string; confirmLabel: string; destructive?: boolean }
    > = {
      active: {
        title: "Approve / Reactivate University",
        description: `Approve or reactivate ${university.name}? Verification status will be set to verified.`,
        confirmLabel: "Approve",
      },
      pending: {
        title: "Move to Pending",
        description: `Move ${university.name} back to pending review?`,
        confirmLabel: "Move to Pending",
      },
      suspended: {
        title: "Suspend University",
        description: `Suspend ${university.name}? Institutional access will be paused until reactivated.`,
        confirmLabel: "Suspend",
        destructive: true,
      },
      rejected: {
        title: "Reject Registration",
        description: `Reject registration for ${university.name}?`,
        confirmLabel: "Reject",
        destructive: true,
      },
    };

    const meta = config[status];
    setConfirmState({
      ...meta,
      onConfirm: async () => {
        try {
          setActionError("");
          await updateStatus(university.id, status);
          setViewing(null);
        } catch (err) {
          setActionError(
            err instanceof Error ? err.message : "Unable to update status.",
          );
        }
      },
    });
  }

  function handleDelete(university: University) {
    setConfirmState({
      title: "Delete University",
      description: `Delete ${university.name}? This action cannot be undone. Universities with student records cannot be deleted.`,
      confirmLabel: "Delete",
      destructive: true,
      onConfirm: async () => {
        try {
          setActionError("");
          await remove(university.id);
        } catch (err) {
          setActionError(
            err instanceof Error ? err.message : "Unable to delete university.",
          );
        }
      },
    });
  }

  async function runConfirmedAction() {
    if (!confirmState) return;
    try {
      setConfirmLoading(true);
      await confirmState.onConfirm();
    } finally {
      setConfirmLoading(false);
      setConfirmState(null);
    }
  }

  function exportCsv() {
    const headers = [
      "University ID",
      "University Name",
      "Short Name",
      "Email",
      "Phone",
      "City",
      "Country",
      "Students",
      "Verification",
      "Status",
      "Subscription",
    ];

    const rows = universities.map((item) => [
      item.universityId,
      item.name,
      item.shortName,
      item.email,
      item.phone,
      item.city,
      item.country,
      item.studentCount,
      item.verificationStatus,
      item.status,
      item.subscriptionStatus,
    ]);

    const escapeCsv = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "utc-universities.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Universities"
        description="Manage partner universities, review registrations, and monitor institutional accounts."
        badge={<Badge variant="secondary">Platform Management</Badge>}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCsv}
              disabled={universities.length === 0}
            >
              <Download size={14} />
              Export CSV
            </Button>
            <Button size="sm" onClick={openCreate}>
              <Plus size={15} />
              Add University
            </Button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-md ${stat.color}`}
                  >
                    <Icon size={17} />
                  </div>
                </div>
                <p className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground">
                  {stat.value.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  University accounts
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              University Directory
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              View and manage registered institutions.
            </p>
          </div>
          <Button
            variant="outline"
            size="xs"
            onClick={() => void refresh()}
            disabled={loading}
          >
            <RefreshCw size={13} />
            Refresh
          </Button>
        </div>

        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-[minmax(220px,1fr)_170px_170px]">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={filters.search}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  search: event.target.value,
                }))
              }
              placeholder="Search universities..."
              aria-label="Search universities"
              className="h-9 w-full rounded-md border border-input bg-card pl-9 pr-3 text-xs text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>

          <select
            value={filters.status}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                status: event.target.value as typeof current.status,
              }))
            }
            aria-label="Filter by status"
            className="h-9 rounded-md border border-input bg-card px-3 text-xs text-foreground outline-none focus:border-ring"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            value={filters.verification}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                verification: event.target.value as typeof current.verification,
              }))
            }
            aria-label="Filter by verification"
            className="h-9 rounded-md border border-input bg-card px-3 text-xs text-foreground outline-none focus:border-ring"
          >
            <option value="all">All verification</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {error ? (
          <div
            role="alert"
            className="m-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700"
          >
            {error}
          </div>
        ) : null}

        {actionError ? (
          <div
            role="alert"
            className="m-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700"
          >
            {actionError}
          </div>
        ) : null}

        <UniversityTable
          universities={universities}
          loading={loading}
          onView={setViewing}
          onEdit={openEdit}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />

        <div className="flex items-center gap-2 border-t border-border px-5 py-3">
          <GraduationCap size={14} className="text-muted-foreground" />
          <p className="text-[11px] text-muted-foreground">
            University registration and verification management
          </p>
          <div className="ml-auto">
            <Badge variant="default">UTC Admin</Badge>
          </div>
        </div>
      </Card>

      <UniversityFormDialog
        open={formOpen}
        university={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
      />

      <UniversityDetailsDialog
        university={viewing}
        onClose={() => setViewing(null)}
      />

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title ?? "Confirm action"}
        description={confirmState?.description ?? ""}
        confirmLabel={confirmState?.confirmLabel}
        destructive={confirmState?.destructive}
        loading={confirmLoading}
        onConfirm={() => void runConfirmedAction()}
        onClose={() => !confirmLoading && setConfirmState(null)}
      />
    </div>
  );
}
