"use client";

import { PageHeader } from "@/src/shared/components";
import { SkillList } from "@/src/entities/skill";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentSkillsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Skills" description="Technical and soft skills with proficiency levels." />
      <SkillList studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
