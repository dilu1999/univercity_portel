"use client";

import { Award, Briefcase, FolderLock, Lock } from "lucide-react";
import { PageHeader, StatCard } from "@/src/shared/components";
import { StudentProfile, useStudent } from "@/src/entities/student";
import { ConsentManagementPanel } from "@/src/features/consent-management";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentDashboardPage() {
  const { data: student } = useStudent(DEMO_STUDENT_ID);
  return (
    <div className="space-y-6">
      <PageHeader title="Student Dashboard" description="Manage your verified profile, documents, and consent controls." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Profile Status" value="Verified" subtitle="Approved by CIT" icon={<Award className="h-4 w-4" />} />
        <StatCard title="Active Matches" value="2" subtitle="Shortlisted for 1" icon={<Briefcase className="h-4 w-4" />} />
        <StatCard title="Private Documents" value="2" subtitle="CV & Transcript" icon={<FolderLock className="h-4 w-4" />} />
        <StatCard title="Consent Controls" value="1 / 2" subtitle="Active permissions" icon={<Lock className="h-4 w-4" />} />
      </div>
      {student ? <StudentProfile student={student} /> : null}
      <ConsentManagementPanel studentId={DEMO_STUDENT_ID} />
    </div>
  );
}
