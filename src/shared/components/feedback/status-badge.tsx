import { Badge, type BadgeProps } from "@/src/shared/components/ui";
import { titleCase } from "@/src/shared/utils";

const STATUS_VARIANT_MAP: Record<string, BadgeProps["variant"]> = {
  ACTIVE: "success",
  VERIFIED: "success",
  APPROVED: "success",
  PAID: "success",
  HIRED: "success",
  SELECTED: "success",
  COMPLETED: "success",
  GRANTED: "success",
  OPEN: "success",
  PASSED: "success",
  READY: "success",

  PENDING: "warning",
  PENDING_APPROVAL: "warning",
  IN_REVIEW: "warning",
  UNDER_REVIEW: "warning",
  PENDING_VERIFICATION: "warning",
  TRIAL: "warning",
  SCHEDULED: "info",
  SHORTLISTED: "info",
  INTERVIEWING: "info",
  SUBMITTED: "info",
  OFFERED: "info",
  PROCESSING: "info",
  DRAFT: "secondary",
  PAUSED: "secondary",
  UNVERIFIED: "secondary",

  REJECTED: "danger",
  SUSPENDED: "danger",
  FAILED: "danger",
  CANCELLED: "danger",
  WITHDRAWN: "danger",
  EXPIRED: "danger",
  OVERDUE: "danger",
  REVOKED: "danger",
  CLOSED: "outline",
  ARCHIVED: "outline",
  INACTIVE: "outline",
};

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const normalized = status.toUpperCase();
  const variant = STATUS_VARIANT_MAP[normalized] ?? "secondary";
  return (
    <Badge variant={variant} className={className}>
      {titleCase(status)}
    </Badge>
  );
}
