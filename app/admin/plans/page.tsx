"use client";

import { PageHeader } from "@/src/shared/components";
import { SubscriptionCheckoutPanel } from "@/src/features/subscription-checkout";

export default function AdminPlansPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscription Plans"
        description="Configure monthly and annual campus plans and monitor tenant renewals."
      />
      <SubscriptionCheckoutPanel />
    </div>
  );
}
