"use client";

import * as React from "react";
import { ShieldAlert } from "lucide-react";
import { usePermissions } from "@/src/shared/hooks";
import type { Permission, UserRole } from "@/src/shared/types";
import { Card } from "@/src/shared/components/ui";

export function RoleGuard({
  allowedRoles,
  requiredPermission,
  children,
  fallback,
}: {
  allowedRoles?: UserRole[];
  requiredPermission?: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { hasRole, hasPermission } = usePermissions();

  const roleOk = allowedRoles ? hasRole(allowedRoles) : true;
  const permissionOk = requiredPermission
    ? hasPermission(requiredPermission)
    : true;

  if (!roleOk || !permissionOk) {
    return (
      fallback ?? (
        <Card className="flex flex-col items-center justify-center p-10 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">
            Restricted View
          </h3>
          <p className="mt-1 max-w-md text-xs text-muted-foreground">
            Your current role does not have permission to view this section.
            Access controls are enforced by the backend API.
          </p>
        </Card>
      )
    );
  }

  return <>{children}</>;
}
