"use client";

import { PageHeader } from "@/src/shared/components";
import { SubscriptionCheckoutPanel } from "@/src/features/subscription-checkout";

export default function UniversitySubscriptionPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Subscription" description="Manage your campus plan, seat limits, and renewal schedule." />
      <SubscriptionCheckoutPanel />
    </div>
  );
}
