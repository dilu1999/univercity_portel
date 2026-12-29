"use client";

import * as React from "react";
import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PageHeader,
} from "@/src/shared/components";

interface OnboardingRecord {
  id: string;
  candidateName: string;
  roleTitle: string;
  country: "USA" | "New Zealand";
  offerAccepted: boolean;
  referenceCheck: boolean;
  rightToWorkVerified: boolean;
  backgroundCheck: boolean;
  contractSigned: boolean;
}

const STORAGE_KEY = "utc_onboarding_v1";

const DEFAULT_RECORDS: OnboardingRecord[] = [
  {
    id: "onb-1",
    candidateName: "Liam Carter",
    roleTitle: "Frontend Engineering Intern",
    country: "USA",
    offerAccepted: true,
    referenceCheck: true,
    rightToWorkVerified: false,
    backgroundCheck: false,
    contractSigned: false,
  },
  {
    id: "onb-2",
    candidateName: "Maya Patel",
    roleTitle: "Associate Backend Engineer",
    country: "New Zealand",
    offerAccepted: true,
    referenceCheck: false,
    rightToWorkVerified: true,
    backgroundCheck: false,
    contractSigned: false,
  },
];

const CHECK_ITEMS: { key: keyof Pick<
  OnboardingRecord,
  "offerAccepted" | "referenceCheck" | "rightToWorkVerified" | "backgroundCheck" | "contractSigned"
>; label: string }[] = [
  { key: "offerAccepted", label: "Offer Letter Accepted" },
  { key: "referenceCheck", label: "Reference Check Documents" },
  { key: "rightToWorkVerified", label: "Right-to-Work / Visa Eligibility Verified" },
  { key: "backgroundCheck", label: "Background Check Completed" },
  { key: "contractSigned", label: "Employment Contract Signed" },
];

export default function CompanyOnboardingPage() {
  const [records, setRecords] = React.useState<OnboardingRecord[]>(DEFAULT_RECORDS);

  React.useEffect(() => {
    let cancelled = false;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as OnboardingRecord[];
        if (!cancelled && Array.isArray(parsed)) {
          Promise.resolve(parsed).then((data) => {
            if (!cancelled) setRecords(data);
          });
        }
      }
    } catch {
      // Keep default mock data.
    }
    return () => {
      cancelled = true;
    };
  }, []);

  function toggle(
    id: string,
    key: (typeof CHECK_ITEMS)[number]["key"],
  ) {
    setRecords((prev) => {
      const next = prev.map((rec) =>
        rec.id === id ? { ...rec, [key]: !rec[key] } : rec,
      );
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hiring & Onboarding Compliance"
        description="Post-offer verification checklist for reference checks, right-to-work eligibility (USA / New Zealand), background checks, and contracts."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {records.map((rec) => {
          const doneCount = CHECK_ITEMS.filter((c) => rec[c.key]).length;
          const allDone = doneCount === CHECK_ITEMS.length;
          return (
            <Card key={rec.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
                <div>
                  <CardTitle className="text-[15px]">{rec.candidateName}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {rec.roleTitle} · Work Country: {rec.country}
                  </p>
                </div>
                <Badge variant={allDone ? "success" : "warning"}>
                  {allDone ? (
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                  ) : (
                    <FileCheck2 className="mr-1 h-3 w-3" />
                  )}
                  {doneCount} / {CHECK_ITEMS.length} Complete
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2.5 border-t border-border pt-4">
                {CHECK_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-xs hover:bg-muted/30"
                  >
                    <span className="inline-flex items-center gap-2 text-foreground">
                      <input
                        type="checkbox"
                        checked={rec[item.key]}
                        onChange={() => toggle(rec.id, item.key)}
                        className="h-4 w-4 accent-primary"
                      />
                      {item.label}
                    </span>
                    <Badge variant={rec[item.key] ? "success" : "outline"} className="text-[10px]">
                      {rec[item.key] ? "Verified" : "Pending"}
                    </Badge>
                  </label>
                ))}
                <p className="flex items-center gap-1.5 pt-2 text-[11px] text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Sensitive compliance documents are restricted under GDPR access rules.
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
