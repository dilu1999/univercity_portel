"use client";

import { PageHeader } from "@/src/shared/components";
import { DegreeProgrammeTable } from "@/src/entities/degree-programme";
import { UNI_1 } from "@/src/mocks";

export default function UniversityProgrammesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Degree Programmes" description="Manage degree titles, levels, duration, and credits." />
      <DegreeProgrammeTable universityId={UNI_1} />
    </div>
  );
}
