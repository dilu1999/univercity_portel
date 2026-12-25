"use client";

import { PageHeader } from "@/src/shared/components";
import { FacultyTable } from "@/src/entities/faculty";
import { UNI_1 } from "@/src/mocks";

export default function UniversityFacultiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Faculties" description="Manage academic faculties scoped to your university tenant." />
      <FacultyTable universityId={UNI_1} />
    </div>
  );
}
