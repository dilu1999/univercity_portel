"use client";

import Link from "next/link";
import { ArrowLeft, Download, Lock, ShieldCheck, Trash2 } from "lucide-react";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import {
  PrivacyChoicesIcon,
  useGdprConsent,
} from "@/src/shared/components/privacy/gdpr-consent";

const GDPR_RIGHTS = [
  {
    article: "Art. 6 & 7",
    title: "Explicit Consent & Withdrawal",
    description:
      "University subscriptions never grant employers automatic access to student records. Students explicitly opt in and can withdraw consent at any time.",
  },
  {
    article: "Art. 15",
    title: "Right of Access",
    description:
      "Users can inspect all stored profile details, academic verification status, documents, and active data-sharing permissions.",
  },
  {
    article: "Art. 17",
    title: "Right to Erasure",
    description:
      "Request permanent deletion of personal records and uploaded private documents subject to statutory audit retention rules.",
  },
  {
    article: "Art. 20",
    title: "Data Portability",
    description:
      "Export personal profile, skills, certifications, and consent logs in a structured machine-readable JSON format.",
  },
];

export default function PrivacyCenterPage() {
  const { openPreferences, preferences } = useGdprConsent();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to UTC
          </Link>
          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground"
          >
            <PrivacyChoicesIcon className="h-3.5 w-7" />
            Cookie Preferences
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              GDPR Compliant Architecture
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Privacy Policy & Data Rights Center
            </h1>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Data minimization, tenant isolation, and explicit student consent
              are enforced by design across all four UTC portals.
            </p>
          </div>
          <Button size="sm" onClick={openPreferences}>
            Manage Cookie Consent
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {GDPR_RIGHTS.map((item) => (
            <Card key={item.article}>
              <CardHeader className="pb-2">
                <span className="text-[11px] font-medium text-primary">
                  GDPR {item.article}
                </span>
                <CardTitle className="text-[15px]">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-[13px] leading-relaxed text-muted-foreground">
                {item.description}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-[15px]">
              Current Consent Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1 text-[12px] text-muted-foreground">
              <p>
                <Lock className="mr-1.5 inline h-3.5 w-3.5 text-foreground" />
                Essential cookies:{" "}
                <strong className="text-foreground">Always Active</strong> •
                Functional:{" "}
                <strong className="text-foreground">
                  {preferences.functional ? "Opted In" : "Off"}
                </strong>{" "}
                • Analytics:{" "}
                <strong className="text-foreground">
                  {preferences.analytics ? "Opted In" : "Off"}
                </strong>
              </p>
              <p>
                Full backend enforcement for Data Subject Access Requests (DSAR)
                connects to FastAPI `/privacy/*` endpoints.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="xs" disabled>
                <Download className="h-3.5 w-3.5" />
                Export JSON (Art. 20)
              </Button>
              <Button variant="outline" size="xs" disabled>
                <Trash2 className="h-3.5 w-3.5" />
                Request Erasure (Art. 17)
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
