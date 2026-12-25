"use client";

import { Check } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@/src/shared/components";
import { formatCurrency, formatDate } from "@/src/shared/utils";
import { useSubscriptionPlans, useSubscriptions } from "../hooks/use-subscriptions";
import type { Subscription } from "../types/subscription.types";

export function SubscriptionPlanGrid() {
  const { data = [] } = useSubscriptionPlans();
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {data.map((plan) => (
        <Card key={plan.id} className="flex flex-col">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>{plan.name}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Up to {plan.maxStudents.toLocaleString()} students •{" "}
                {plan.maxCoordinators} coordinators
              </p>
            </div>
            <Badge variant="default">{plan.billingCycle}</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-3xl font-semibold text-foreground">
              {formatCurrency(plan.priceUsd)}
              <span className="text-xs font-normal text-muted-foreground">
                /{plan.billingCycle === "ANNUAL" ? "year" : "month"}
              </span>
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

const columns: ColumnDef<Subscription>[] = [
  {
    key: "university",
    header: "University",
    cell: (s) => (
      <div>
        <p className="font-medium text-foreground">{s.universityName}</p>
        <p className="text-xs text-muted-foreground">{s.planName}</p>
      </div>
    ),
  },
  {
    key: "cycle",
    header: "Cycle",
    cell: (s) => <Badge variant="secondary">{s.billingCycle}</Badge>,
  },
  {
    key: "amount",
    header: "Amount",
    cell: (s) => <span className="font-medium">{formatCurrency(s.amountUsd)}</span>,
  },
  {
    key: "renewal",
    header: "Renewal Date",
    cell: (s) => (
      <span className="text-xs text-muted-foreground">{formatDate(s.renewalDate)}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (s) => <StatusBadge status={s.status} />,
  },
];

export function SubscriptionTable() {
  const { data = [], isLoading } = useSubscriptions();
  return <DataTable data={data} columns={columns} isLoading={isLoading} />;
}
