"use client";

import { PageHeader } from "@/src/shared/components";
import { CandidateShortlistingPanel } from "@/src/features/candidate-shortlisting";

export default function CompanyPipelinePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Recruitment Pipeline" description="Track candidates across submission, shortlist, interview, and offer stages." />
      <CandidateShortlistingPanel />
    </div>
  );
}
