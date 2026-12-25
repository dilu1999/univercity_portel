"use client";

import { Building2, CreditCard, ShieldCheck, Users } from "lucide-react";
import { PageHeader, StatCard } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";
import { NotificationCenter } from "@/src/features/notification-center";
import { AuditLogTable } from "@/src/entities/audit-log";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Admin Dashboard"
        description="Monitor universities, users, revenue, compliance, and audit events."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Registered Universities" value="3" trend="+1 this month" icon={<Building2 className="h-4 w-4" />} />
        <StatCard title="Active Platform Users" value="4,284" trend="+12%" icon={<Users className="h-4 w-4" />} />
        <StatCard title="Annual Recurring Revenue" value="$5,289" subtitle="2 active subscriptions" icon={<CreditCard className="h-4 w-4" />} />
        <StatCard title="Pending Verifications" value="1" subtitle="GMEA awaiting review" trendPositive={false} trend="Action needed" icon={<ShieldCheck className="h-4 w-4" />} />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PlacementTrendChart title="Platform Placement Activity" />
        </div>
        <NotificationCenter />
      </div>
      <AuditLogTable />
    </div>
  );
}
