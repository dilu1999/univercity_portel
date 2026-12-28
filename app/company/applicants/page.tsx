"use client";

import { PageHeader } from "@/src/shared/components";
import { CompanyApplicantsPanel } from "@/src/features/company-applicants";

export default function CompanyApplicantsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Applied Candidates"
        description="Review students who applied to your approved job postings, verify GDPR consent, and update recruitment stages."
      />
      <CompanyApplicantsPanel />
    </div>
  );
}
