"use client";

import { PageHeader } from "@/src/shared/components";
import { FacultiesManager } from "@/src/features/academic-management";

export default function UniversityFacultiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Faculties"
        description="Add and manage academic faculties."
      />
      <FacultiesManager />
    </div>
  );
}
