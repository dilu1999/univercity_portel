"use client";

import { PageHeader } from "@/src/shared/components";
import { VacancyTable } from "@/src/entities/vacancy";

export default function CompanyVacanciesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Vacancies" description="Manage open job and internship opportunities." />
      <VacancyTable />
    </div>
  );
}
