"use client";

import { PageHeader } from "@/src/shared/components";
import { DepartmentsManager } from "@/src/features/academic-management";

export default function UniversityDepartmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments"
        description="Add and manage academic departments."
      />
      <DepartmentsManager />
    </div>
  );
}
