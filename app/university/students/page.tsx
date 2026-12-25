"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentTable } from "@/src/entities/student";
import { StudentRegistrationPanel } from "@/src/features/student-registration";
import { UNI_1 } from "@/src/mocks";

export default function UniversityStudentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="Directory of university students with verification and consent indicators." />
      <StudentTable universityId={UNI_1} />
      <StudentRegistrationPanel />
    </div>
  );
}
