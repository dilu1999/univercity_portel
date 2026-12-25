"use client";

import { PageHeader } from "@/src/shared/components";
import { CandidateFilteringPanel } from "@/src/features/candidate-filtering";

export default function CompanyCandidatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Candidate Search" description="Filter verified candidates by skill and academic GPA." />
      <CandidateFilteringPanel />
    </div>
  );
}
