"use client";

import { PageHeader } from "@/src/shared/components";
import { UniversityVerificationQueue } from "@/src/features/university-verification";
import { UniversityRegistrationForm } from "@/src/features/university-registration";

export default function AdminUniversitiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Universities"
        description="Verify incoming university registrations and manage tenant institutions."
      />
      <UniversityVerificationQueue />
      <UniversityRegistrationForm />
    </div>
  );
}
