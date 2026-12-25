"use client";

import { PageHeader } from "@/src/shared/components";
import { StudentProfile, useStudent } from "@/src/entities/student";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentProfilePage() {
  const { data: student } = useStudent(DEMO_STUDENT_ID);
  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" description="Personal summary, university verification badge, and career overview." />
      {student ? <StudentProfile student={student} /> : null}
    </div>
  );
}
