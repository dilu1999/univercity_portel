"use client";

import {
  CalendarDays,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { Badge, type BadgeProps } from "@/src/shared/components/ui";
import type { University } from "../types/university.types";

interface Props {
  university: University | null;
  onClose: () => void;
}

const statusVariant: Record<University["status"], BadgeProps["variant"]> = {
  active: "success",
  pending: "warning",
  suspended: "danger",
  rejected: "danger",
};

const verificationVariant: Record<
  University["verificationStatus"],
  BadgeProps["variant"]
> = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

const subscriptionVariant: Record<
  University["subscriptionStatus"],
  BadgeProps["variant"]
> = {
  active: "success",
  pending: "warning",
  expired: "danger",
  cancelled: "secondary",
};

export function UniversityDetailsDialog({ university, onClose }: Props) {
  if (!university) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-3 backdrop-blur-[1px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="university-details-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-border bg-card shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-border p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-primary/10 text-sm font-bold text-primary">
              {university.shortName.slice(0, 4)}
            </div>
            <div>
              <h2
                id="university-details-title"
                className="text-[15px] font-semibold text-foreground"
              >
                {university.name}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {university.universityId}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant={statusVariant[university.status]}>
              {university.status}
            </Badge>
            <Badge variant={verificationVariant[university.verificationStatus]}>
              {university.verificationStatus} verification
            </Badge>
            <Badge variant={subscriptionVariant[university.subscriptionStatus]}>
              {university.subscriptionStatus} subscription
            </Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Detail icon={Mail} label="Official email" value={university.email} />
            <Detail
              icon={Phone}
              label="Contact number"
              value={university.phone || "Not provided"}
            />
            <Detail
              icon={MapPin}
              label="Location"
              value={[university.city, university.country]
                .filter(Boolean)
                .join(", ")}
            />
            <Detail
              icon={CalendarDays}
              label="Established"
              value={university.establishedYear?.toString() ?? "Not provided"}
            />
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">Website</p>
            {university.website ? (
              <a
                href={university.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:underline"
              >
                {university.website}
                <ExternalLink size={12} />
              </a>
            ) : (
              <p className="mt-1 text-[13px] text-foreground">Not provided</p>
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">Address</p>
            <p className="mt-1 text-[13px] text-foreground">
              {university.address || "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Description
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-foreground">
              {university.description || "No description provided."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-muted/40 p-4">
            <div>
              <p className="text-xs text-muted-foreground">Student records</p>
              <p className="mt-1 text-xl font-semibold text-foreground">
                {university.studentCount.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Created</p>
              <p className="mt-1 text-[13px] font-medium text-foreground">
                {new Date(university.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={15} className="mt-0.5 text-muted-foreground" />
      <div>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-[13px] text-foreground">{value}</p>
      </div>
    </div>
  );
}
