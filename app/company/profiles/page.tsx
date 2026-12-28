"use client";

import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Badge, PageHeader } from "@/src/shared/components";
import {
  StudentProfile,
  useStudents,
  type Student,
} from "@/src/entities/student";
import { StudentProfilePreviewModal } from "@/src/features/weekly-feedback";

export default function CompanyProfilesPage() {
  const { data } = useStudents({ status: "VERIFIED" });
  const [selected, setSelected] = useState<Student | null>(null);

  const candidates = (data?.items ?? []).filter((s) => s.consentGranted);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Candidate Profiles"
        description="Click any candidate profile to view full academic details, skills, preferences, and weekly feedback."
      />
      <div className="space-y-4">
        {candidates.map((student) => (
          <div
            key={student.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(student)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(student);
              }
            }}
            className="group cursor-pointer rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-ring/30"
          >
            <StudentProfile student={student} />
            <div className="-mt-1 flex flex-wrap items-center justify-between gap-2 rounded-b-lg border border-t-0 border-border bg-muted/30 px-5 py-2 text-xs text-muted-foreground transition-colors group-hover:bg-accent/50">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {student.careerPreferences.locations.join(", ") || "Flexible"}
                </span>
                {student.careerPreferences.employmentTypes.map((type) => (
                  <Badge key={type} variant="outline" className="text-[10px]">
                    {type}
                  </Badge>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-medium text-primary">
                View Full Details
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <StudentProfilePreviewModal
        student={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
