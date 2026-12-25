"use client";

import { PageHeader } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";

export default function UniversityReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Analytics for graduate employability and employer engagement." />
      <PlacementTrendChart title="University Placement Report" />
    </div>
  );
}
