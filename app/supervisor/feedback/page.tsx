"use client";

import { PageHeader } from "@/src/shared/components";
import { WeeklyFeedbackPanel } from "@/src/features/weekly-feedback";

export default function SupervisorFeedbackPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Feedback Log"
        description="View submitted weekly feedback and click any candidate name to open their profile."
      />
      <WeeklyFeedbackPanel allowCreate />
    </div>
  );
}
