"use client";

import { PageHeader } from "@/src/shared/components";
import { ProgrammesManager } from "@/src/features/academic-management";

export default function UniversityProgrammesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Degree Programmes"
        description="Create degree programmes and assign them to departments and faculties."
      />
      <ProgrammesManager />
    </div>
  );
}
