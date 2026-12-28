"use client";

import { PageHeader } from "@/src/shared/components";
import { AdminVacancyApprovalPanel } from "@/src/features/vacancy-management";

export default function AdminVacanciesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Job Approvals"
        description="Review vacancies submitted by Company HR. Approved jobs become visible to students for applying."
      />
      <AdminVacancyApprovalPanel />
    </div>
  );
}
