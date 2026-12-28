"use client";

import { PageHeader } from "@/src/shared/components";
import { WeeklyFeedbackPanel } from "@/src/features/weekly-feedback";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentFeedbackPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Feedback"
        description="Review mentor and faculty advisor feedback for your weekly progress."
      />
      <WeeklyFeedbackPanel studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
