"use client";

import { ROLE_PERMISSIONS } from "@/src/shared/lib/constants";
import { useAppStore } from "@/src/shared/lib/auth-store";
import type { Permission, UserRole } from "@/src/shared/types";

export function usePermissions() {
  const user = useAppStore((state) => state.user);
  const role: UserRole | null = user?.role ?? null;
  const permissions = role ? ROLE_PERMISSIONS[role] : [];

  const hasPermission = (permission: Permission) =>
    permissions.includes(permission);

  const hasAnyPermission = (required: Permission[]) =>
    required.some((permission) => permissions.includes(permission));

  const hasRole = (allowedRoles: UserRole[]) =>
    role ? allowedRoles.includes(role) : false;

  return {
    user,
    role,
    permissions,
    hasPermission,
    hasAnyPermission,
    hasRole,
    universityId: user?.universityId ?? null,
  };
}
