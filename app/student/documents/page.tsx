"use client";

import { PageHeader } from "@/src/shared/components";
import { DocumentUploadPanel } from "@/src/features/document-upload";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentDocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Documents" description="Secure CV, transcript, and portfolio management with access controls." />
      <DocumentUploadPanel studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
