"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GitBranch, MapPin } from "lucide-react";
import { Badge, Button, EmptyState, PageHeader } from "@/src/shared/components";
import {
  StudentProfile,
  useStudents,
  type Student,
} from "@/src/entities/student";
import {
  FullCandidateProfileModal,
  useHrWorkflow,
} from "@/src/features/hr-workflow";

export default function CompanyProfilesPage() {
  const { data } = useStudents({ pageSize: 50 });
  const {
    selectedProfileIds,
    pipelineCandidateIds,
    addToPipeline,
  } = useHrWorkflow();
  const [selected, setSelected] = useState<Student | null>(null);

  const candidates = (data?.items ?? []).filter(
    (s) => s.consentGranted && selectedProfileIds.includes(s.id),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Candidate Profiles"
        description="Candidates selected from Candidate Search. Click any card to inspect full profile details and move them to the Pipeline."
        actions={
          <Link href="/company/pipeline">
            <Button size="sm">
              <GitBranch className="h-3.5 w-3.5" />
              Open Pipeline ({pipelineCandidateIds.length})
            </Button>
          </Link>
        }
      />

      {candidates.length === 0 ? (
        <EmptyState
          title="No candidates selected yet"
          description="Select candidates from Candidate Search to review their full profiles here."
          action={
            <Link href="/company/candidates">
              <Button size="sm">Go to Candidate Search</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {candidates.map((student) => {
            const inPipeline = pipelineCandidateIds.includes(student.id);
            return (
              <div
                key={student.id}
                className="overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(student)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(student);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <StudentProfile student={student} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/30 px-5 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {student.careerPreferences.locations.join(", ") || "Flexible"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(student)}
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      View Full Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {inPipeline ? (
                    <Badge variant="success">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      In Pipeline
                    </Badge>
                  ) : (
                    <Button
                      size="xs"
                      onClick={() => addToPipeline(student.id)}
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      Select for Pipeline
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <FullCandidateProfileModal
        student={selected}
        onClose={() => setSelected(null)}
        footerAction={
          selected ? (
            pipelineCandidateIds.includes(selected.id) ? (
              <Link href="/company/pipeline">
                <Button size="sm">
                  Go to Pipeline
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <Button
                size="sm"
                onClick={() => addToPipeline(selected.id)}
              >
                <GitBranch className="h-3.5 w-3.5" />
                Select for Pipeline
              </Button>
            )
          ) : null
        }
      />
    </div>
  );
}
