"use client";

import { PageHeader } from "@/src/shared/components";
import { ConsentManagementPanel } from "@/src/features/consent-management";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentPrivacyPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Privacy & Consent" description="Explicitly grant or withdraw data-sharing permissions per purpose." />
      <ConsentManagementPanel studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
