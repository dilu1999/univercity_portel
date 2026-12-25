"use client";

import { PageHeader } from "@/src/shared/components";
import { ExperienceList } from "@/src/entities/experience";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentExperiencePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Experience" description="Internships, work history, and research roles." />
      <ExperienceList studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
