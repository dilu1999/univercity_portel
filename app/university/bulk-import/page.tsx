"use client";

import { PageHeader } from "@/src/shared/components";
import { BulkStudentImportPanel } from "@/src/features/bulk-student-import";

export default function UniversityBulkImportPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Bulk Student Import" description="Onboard cohorts quickly using validated CSV uploads." />
      <BulkStudentImportPanel />
    </div>
  );
}
