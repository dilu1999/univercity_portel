"use client";

import { PageHeader } from "@/src/shared/components";
import { CompanyVacancyPanel } from "@/src/features/vacancy-management";

export default function CompanyVacanciesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Vacancies"
        description="Post new jobs and internships. Postings go through Admin approval before appearing to students."
      />
      <CompanyVacancyPanel />
    </div>
  );
}
