"use client";

import { useState } from "react";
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
import { useSubscriptions } from "../hooks/use-subscriptions";
import type { Subscription } from "../types/subscription.types";

const PORTAL_PACKAGES = [
  {
    id: "pkg-university",
    name: "University Portal",
    description: "Manage faculties, students, verification, and placement tracking.",
    monthlyUsd: 299,
    annualUsd: 2870,
    features: [
      "Up to 10,000 student profiles",
      "Faculty, Department & Degree setup",
      "Bulk CSV import & verification queue",
      "Consent-aware placement analytics",
    ],
  },
  {
    id: "pkg-company",
    name: "Company HR Portal",
    description: "Source verified talent, post roles, interview, and onboard hires.",
    monthlyUsd: 399,
    annualUsd: 3830,
    features: [
      "Unlimited job postings & screening Qs",
      "Candidate Search, Profiles & Pipeline",
      "Interview minutes, docs & onboarding checklist",
      "Supervisor accounts & weekly feedback",
    ],
  },
  {
    id: "pkg-bundle",
    name: "All-Portal Enterprise",
    description: "Full access to University, Company HR, and Supervisor portals.",
    monthlyUsd: 599,
    annualUsd: 5750,
    badge: "Best Value",
    features: [
      "Everything in University & Company HR",
      "Unlimited Supervisor portals",
      "GDPR compliance & DSAR audit logs",
      "Priority SLA & API integration support",
    ],
  },
];

export function SubscriptionPlanGrid() {
  const [billing, setBilling] = useState<"MONTHLY" | "ANNUAL">("ANNUAL");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Portal-Based Pricing Model
          </h2>
          <p className="text-xs text-muted-foreground">
            Choose the portal(s) you need with flexible monthly or annual billing.
          </p>
        </div>
        <div className="inline-flex items-center rounded-md border border-border bg-muted/40 p-1 text-xs">
          <button
            type="button"
            onClick={() => setBilling("MONTHLY")}
            className={`rounded px-3 py-1.5 font-medium transition-colors ${
              billing === "MONTHLY"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("ANNUAL")}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-medium transition-colors ${
              billing === "ANNUAL"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>Annual</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                billing === "ANNUAL"
                  ? "bg-white/20 text-white"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              Save 20%
            </span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {PORTAL_PACKAGES.map((pkg) => {
          const price = billing === "ANNUAL" ? pkg.annualUsd : pkg.monthlyUsd;
          return (
            <Card key={pkg.id} className="flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-[15px]">{pkg.name}</CardTitle>
                  {pkg.badge ? <Badge variant="success">{pkg.badge}</Badge> : null}
                </div>
                <p className="text-xs text-muted-foreground">{pkg.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-3xl font-semibold text-foreground">
                  {formatCurrency(price)}
                  <span className="text-xs font-normal text-muted-foreground">
                    /{billing === "ANNUAL" ? "year" : "month"}
                  </span>
                </p>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

const columns: ColumnDef<Subscription>[] = [
  {
    key: "university",
    header: "Organization",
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
