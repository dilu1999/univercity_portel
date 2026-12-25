"use client";

import { PageHeader } from "@/src/shared/components";
import { RecruitmentTable } from "@/src/entities/recruitment";

export default function UniversitySubmissionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Candidate Submissions" description="Track consent-verified student submissions to partner employers." />
      <RecruitmentTable />
    </div>
  );
}
