"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentJobsBoard } from "@/src/features/job-application";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentJobsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Browse Approved Jobs"
        description="Apply to verified job and internship postings approved by Platform Admin."
      />
      <StudentJobsBoard
        studentId={DEMO_STUDENT_ID}
        studentName="Kavindu Bandara"
      />
    </div>
  );
}
