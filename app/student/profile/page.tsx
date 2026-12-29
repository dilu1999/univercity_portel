"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentFullProfileView } from "@/src/features/student-full-profile";
import { WeeklyFeedbackPanel } from "@/src/features/weekly-feedback";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Edit any section below — changes are saved automatically to local storage."
      />
      <StudentFullProfileView />
      <WeeklyFeedbackPanel studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
