"use client";

import { PageHeader } from "@/src/shared/components";
import { RecruitmentTable } from "@/src/entities/recruitment";

export default function StudentRecruitmentPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Recruitment Status" description="Track your vacancy submissions, shortlist progress, and interviews." />
      <RecruitmentTable />
    </div>
  );
}
