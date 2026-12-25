"use client";

import { PageHeader } from "@/src/shared/components";
import { PaymentProcessingPanel } from "@/src/features/payment-processing";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments & Invoices"
        description="Track subscription invoices, payment references, and settlement statuses."
      />
      <PaymentProcessingPanel />
    </div>
  );
}
