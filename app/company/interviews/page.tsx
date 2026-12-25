"use client";

import { PageHeader } from "@/src/shared/components";
import { InterviewSchedulingPanel } from "@/src/features/interview-scheduling";

export default function CompanyInterviewsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Interviews" description="Schedule interviews and monitor candidate evaluation results." />
      <InterviewSchedulingPanel />
    </div>
  );
}
