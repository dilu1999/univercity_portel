"use client";

import Link from "next/link";
import { Calendar, ClipboardList, Star, UserCheck, Users } from "lucide-react";
import { Button, PageHeader, StatCard } from "@/src/shared/components";
import { PlacementTrendChart } from "@/src/shared/components/data-display/placement-trend-chart";
import { CandidateMatchingBoard } from "@/src/features/candidate-matching";

export default function CompanyDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Company HR Dashboard"
        description="Discover consent-verified graduate talent and manage recruitment pipelines."
        actions={
          <Link href="/company/applicants">
            <Button size="sm">
              <UserCheck className="h-3.5 w-3.5" />
              View Applicants
            </Button>
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Open Vacancies" value="2" subtitle="30 total applicants" icon={<ClipboardList className="h-4 w-4" />} />
        <StatCard title="Verified Candidates" value="2" subtitle="Consent checked" icon={<Users className="h-4 w-4" />} />
        <StatCard title="Shortlisted" value="1" trend="92% match" icon={<Star className="h-4 w-4" />} />
        <StatCard title="Interviews Scheduled" value="1" subtitle="Next: Dec 28" icon={<Calendar className="h-4 w-4" />} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <PlacementTrendChart title="Hiring Funnel Activity" />
        <CandidateMatchingBoard />
      </div>
    </div>
  );
}
