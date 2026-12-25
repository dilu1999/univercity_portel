"use client";

import { BookOpen, GraduationCap, UserCheck, Users } from "lucide-react";
import { PageHeader, StatCard } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";
import { StudentTable } from "@/src/entities/student";
import { UNI_1 } from "@/src/mocks";

export default function UniversityDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="University Dashboard"
        description="Colombo Institute of Technology — Academic structure, students, and placements."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Active Students" value="4,280" trend="+6.4%" icon={<Users className="h-4 w-4" />} />
        <StatCard title="Verified Profiles" value="3,842" subtitle="89.7% verified" icon={<UserCheck className="h-4 w-4" />} />
        <StatCard title="Faculties" value="2" subtitle="5 departments" icon={<BookOpen className="h-4 w-4" />} />
        <StatCard title="Degree Programmes" value="3" subtitle="Bachelor & Master" icon={<GraduationCap className="h-4 w-4" />} />
      </div>
      <PlacementTrendChart title="Campus Placement Velocity" />
      <StudentTable universityId={UNI_1} />
    </div>
  );
}
