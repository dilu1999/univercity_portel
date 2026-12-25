"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentProfile, useStudents } from "@/src/entities/student";

export default function CompanyProfilesPage() {
  const { data } = useStudents({ status: "VERIFIED" });
  return (
    <div className="space-y-6">
      <PageHeader title="Candidate Profiles" description="Detailed profiles for candidates with active data-sharing consent." />
      <div className="space-y-4">
        {(data?.items ?? [])
          .filter((s) => s.consentGranted)
          .map((student) => (
            <StudentProfile key={student.id} student={student} />
          ))}
      </div>
    </div>
  );
}
