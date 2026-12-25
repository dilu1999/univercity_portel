"use client";

import { SubscriptionPlanGrid, SubscriptionTable } from "@/src/entities/subscription";

export function SubscriptionCheckoutPanel() {
  return (
    <div className="space-y-6">
      <SubscriptionPlanGrid />
      <SubscriptionTable />
    </div>
  );
}
