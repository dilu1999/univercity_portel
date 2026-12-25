"use client";

import { PageHeader } from "@/src/shared/components";
import { UserManagementPanel } from "@/src/features/user-management";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Users & Roles"
        description="Manage platform administrators, university coordinators, and employer accounts."
      />
      <UserManagementPanel />
    </div>
  );
}
