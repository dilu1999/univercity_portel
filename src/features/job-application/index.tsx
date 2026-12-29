"use client";

import { useState } from "react";
import { Briefcase, Calendar, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Select,
} from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { UNI_1 } from "@/src/mocks";
import { useVacancies, type Vacancy } from "@/src/entities/vacancy";
import {
  useApplyToVacancy,
  useRecruitments,
} from "@/src/entities/recruitment";

export function StudentJobsBoard({
  studentId,
  studentName = "Kavindu Bandara",
}: {
  studentId: string;
  studentName?: string;
}) {
  const [search, setSearch] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [applyTarget, setApplyTarget] = useState<Vacancy | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Students only ever see admin-approved OPEN vacancies.
  const { data: vacancyData, isLoading } = useVacancies({
    status: "OPEN",
    search,
  });
  const { data: myApplications } = useRecruitments({ studentId });
  const applyMutation = useApplyToVacancy();

  const appliedVacancyIds = new Set(
    (myApplications?.items ?? []).map((r) => r.vacancyId),
  );

  const visibleVacancies = (vacancyData?.items ?? []).filter(
    (v) => !employmentType || v.employmentType === employmentType,
  );

  const handleConfirmApply = async () => {
    if (!applyTarget || !consentChecked) return;
    await applyMutation.mutateAsync({
      universityId: UNI_1,
      vacancyId: applyTarget.id,
      vacancyTitle: applyTarget.title,
      studentId,
      studentName,
      consentVerified: true,
      matchScore: 88,
    });
    setSuccessMsg(
      `Successfully applied to "${applyTarget.title}" at ${applyTarget.companyName}. Track your progress under Recruitment Status.`,
    );
    setApplyTarget(null);
    setConsentChecked(false);
  };

  return (
    <div className="space-y-4">
      {successMsg ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[12px] text-emerald-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMsg(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-card p-3 sm:flex-row sm:items-center">
        <Input
          placeholder="Search approved jobs by role, company, or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-md"
        />
        <Select
          value={employmentType}
          onChange={(e) => setEmploymentType(e.target.value)}
          className="sm:w-44"
        >
          <option value="">All Job Types</option>
          <option value="INTERNSHIP">Internship</option>
          <option value="FULL_TIME">Full Time</option>
          <option value="PART_TIME">Part Time</option>
          <option value="CONTRACT">Contract</option>
        </Select>
      </div>

      {isLoading ? (
        <Card className="p-6 text-sm text-muted-foreground">
          Loading approved job opportunities...
        </Card>
      ) : visibleVacancies.length === 0 ? (
        <EmptyState
          title="No approved jobs found"
          description="Only jobs approved by Platform Admin are listed here. Check back soon or adjust your filters."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleVacancies.map((job) => {
            const hasApplied = appliedVacancyIds.has(job.id);
            return (
              <Card key={job.id} className="flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-[15px]">{job.title}</CardTitle>
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        {job.companyName}
                      </p>
                    </div>
                    <Badge variant="secondary">{job.employmentType}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.requiredSkills.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        Min GPA {job.minGpa.toFixed(1)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Closes {formatDate(job.deadline)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-[11px] text-muted-foreground">
                      {job.applicantCount} applicants
                    </span>
                    {hasApplied ? (
                      <Badge variant="success">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Applied
                      </Badge>
                    ) : (
                      <Button
                        size="xs"
                        onClick={() => {
                          setApplyTarget(job);
                          setConsentChecked(false);
                        }}
                      >
                        Apply Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(applyTarget)}
        onClose={() => setApplyTarget(null)}
        title={applyTarget ? `Apply to ${applyTarget.title}` : "Apply to Job"}
        description={
          applyTarget
            ? `${applyTarget.companyName} • ${applyTarget.location}`
            : undefined
        }
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setApplyTarget(null)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={!consentChecked || applyMutation.isPending}
              onClick={handleConfirmApply}
            >
              {applyMutation.isPending ? "Submitting..." : "Submit Application"}
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-[12px]">
          {(applyTarget?.screeningQuestions?.length ?? 0) > 0 ? (
            <div className="space-y-2.5 rounded-md border border-border bg-card p-3">
              <p className="font-medium text-foreground">
                Role Screening Questions
              </p>
              {applyTarget?.screeningQuestions?.map((q) => (
                <div key={q.id} className="space-y-1">
                  <p className="text-foreground">
                    {q.question}
                    {q.required ? <span className="text-destructive"> *</span> : null}
                  </p>
                  {q.type === "YES_NO" ? (
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <label className="inline-flex items-center gap-1.5">
                        <input type="radio" name={q.id} value="yes" /> Yes
                      </label>
                      <label className="inline-flex items-center gap-1.5">
                        <input type="radio" name={q.id} value="no" /> No
                      </label>
                    </div>
                  ) : (
                    <Input placeholder="Type your answer..." className="h-8 text-xs" />
                  )}
                </div>
              ))}
            </div>
          ) : null}

          <div className="rounded-md border border-border bg-muted/30 p-3 text-muted-foreground">
            <div className="mb-1 flex items-center gap-1.5 font-medium text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              GDPR Explicit Data-Sharing Consent
            </div>
            <p>
              By submitting this application, you authorize UTC to share your
              verified academic summary, skills, and CV with{" "}
              <strong className="text-foreground">
                {applyTarget?.companyName}
              </strong>{" "}
              solely for evaluating this vacancy. You may withdraw consent at
              any time under Privacy & Consent.
            </p>
          </div>
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-input text-primary accent-primary"
            />
            <span className="text-foreground">
              I explicitly consent to share my profile and CV with this employer
              for this application.
            </span>
          </label>
        </div>
      </Modal>
    </div>
  );
}
