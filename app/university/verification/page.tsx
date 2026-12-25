"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentVerificationQueue } from "@/src/features/student-verification";
import { UNI_1 } from "@/src/mocks";

export default function UniversityVerificationPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Student Verification" description="Review and verify student academic profiles before employer discovery." />
      <StudentVerificationQueue universityId={UNI_1} />
    </div>
  );
}
