"use client";

import { PageHeader } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Analytics"
        description="Cross-university placement velocity and student verification metrics."
      />
      <PlacementTrendChart title="Applications vs Confirmed Placements" />
    </div>
  );
}
