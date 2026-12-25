"use client";

import { PageHeader } from "@/src/shared/components";
import { CandidateShortlistingPanel } from "@/src/features/candidate-shortlisting";

export default function CompanyShortlistsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Shortlists" description="Review matched candidates and advance shortlisted talent." />
      <CandidateShortlistingPanel />
    </div>
  );
}
