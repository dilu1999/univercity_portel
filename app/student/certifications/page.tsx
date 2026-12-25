"use client";

import { PageHeader } from "@/src/shared/components";
import { CertificationList } from "@/src/entities/certification";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentCertificationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Certifications" description="Verified credentials and professional certificates." />
      <CertificationList studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
