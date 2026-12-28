"use client";

import { PageHeader } from "@/src/shared/components";
import { WeeklyFeedbackPanel } from "@/src/features/weekly-feedback";

export default function UniversityFeedbackPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Students Weekly Feedback"
        description="Record weekly advisor feedback and click any student name to preview their profile."
      />
      <WeeklyFeedbackPanel allowCreate />
    </div>
  );
}
