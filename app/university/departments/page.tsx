"use client";

import { PageHeader } from "@/src/shared/components";
import { DepartmentTable } from "@/src/entities/department";
import { UNI_1 } from "@/src/mocks";

export default function UniversityDepartmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Departments" description="Manage academic departments under each faculty." />
      <DepartmentTable universityId={UNI_1} />
    </div>
  );
}
