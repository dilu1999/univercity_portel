"use client";

import { PageHeader } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";

export default function CompanyReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Recruitment Reports" description="Measure time-to-shortlist, consent rate, and hiring conversions." />
      <PlacementTrendChart title="Monthly Hiring Activity" />
    </div>
  );
}
