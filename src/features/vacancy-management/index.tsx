"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Trash2, XCircle } from "lucide-react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Badge,
  Button,
  DataTable,
  FormField,
  Input,
  Modal,
  RichTextEditor,
  Select,
  StatusBadge,
  Textarea,
  type ColumnDef,
} from "@/src/shared/components";
import { useAppStore } from "@/src/shared/lib";
import { formatDate } from "@/src/shared/utils";
import {
  useCreateVacancy,
  useUpdateVacancyStatus,
  useVacancies,
  vacancySchema,
  type ScreeningQuestion,
  type Vacancy,
  type VacancyFormValues,
} from "@/src/entities/vacancy";

const DEFAULT_SCREENING_QUESTIONS: ScreeningQuestion[] = [
  {
    id: "sq-rtw",
    question: "Are you legally authorized to work in the role's country (USA / New Zealand)?",
    type: "YES_NO",
    required: true,
  },
];

export function CompanyVacancyPanel() {
  const [open, setOpen] = useState(false);
  const [skillsInput, setSkillsInput] = useState("TypeScript, React, SQL");
  const [questions, setQuestions] = useState<ScreeningQuestion[]>(
    DEFAULT_SCREENING_QUESTIONS,
  );
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] = useState<"YES_NO" | "TEXT">("YES_NO");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const { data, isLoading } = useVacancies({ search, status });
  const createVacancy = useCreateVacancy();

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VacancyFormValues>({
    resolver: zodResolver(vacancySchema) as Resolver<VacancyFormValues>,
    defaultValues: {
      title: "",
      companyName: "CloudAxis Technologies",
      location: "Seattle, USA (Hybrid)",
      employmentType: "INTERNSHIP",
      description: "",
      minGpa: 3.0,
      deadline: "2027-02-28",
    },
  });

  const onSubmit = async (values: VacancyFormValues) => {
    const requiredSkills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const created = await createVacancy.mutateAsync({
      ...values,
      requiredSkills: requiredSkills.length ? requiredSkills : ["Communication"],
      screeningQuestions: questions,
    });
    setSubmittedNotice(
      `"${created.title}" posted and sent for Admin approval. It will appear to students once approved.`,
    );
    reset();
    setSkillsInput("TypeScript, React, SQL");
    setQuestions(DEFAULT_SCREENING_QUESTIONS);
    setNewQuestionText("");
    setOpen(false);
  };

  const columns: ColumnDef<Vacancy>[] = [
    {
      key: "title",
      header: "Vacancy",
      cell: (v) => (
        <div>
          <p className="font-medium text-foreground">{v.title}</p>
          <p className="text-xs text-muted-foreground">
            {v.companyName} • {v.location}
          </p>
          {(v.screeningQuestions?.length ?? 0) > 0 ? (
            <div className="mt-1 flex flex-wrap gap-1">
              <span className="rounded border border-primary/20 bg-primary/5 px-1.5 py-0.5 text-[10px] text-primary">
                {v.screeningQuestions?.length} screening Qs
              </span>
            </div>
          ) : null}
          {v.status === "REJECTED" && v.rejectionReason ? (
            <p className="mt-0.5 text-[11px] text-rose-600">
              Reason: {v.rejectionReason}
            </p>
          ) : null}
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      cell: (v) => <Badge variant="secondary">{v.employmentType}</Badge>,
    },
    {
      key: "minGpa",
      header: "Min GPA",
      cell: (v) => <span className="text-xs font-medium">{v.minGpa.toFixed(1)}</span>,
    },
    {
      key: "applicants",
      header: "Applicants",
      cell: (v) => <span className="font-medium">{v.applicantCount}</span>,
    },
    {
      key: "deadline",
      header: "Deadline",
      cell: (v) => (
        <span className="text-xs text-muted-foreground">
          {formatDate(v.deadline)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Approval Status",
      cell: (v) => <StatusBadge status={v.status} />,
    },
  ];

  return (
    <div className="space-y-4">
      {submittedNotice ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-[12px] text-amber-800">
          <span>{submittedNotice}</span>
          <button
            type="button"
            onClick={() => setSubmittedNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <DataTable
        data={data?.items ?? []}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search vacancies by title, company, or skill..."
        searchValue={search}
        onSearchChange={setSearch}
        filterValue={status}
        onFilterChange={setStatus}
        filterOptions={[
          { label: "Pending Approval", value: "PENDING_APPROVAL" },
          { label: "Open (Approved)", value: "OPEN" },
          { label: "Rejected", value: "REJECTED" },
          { label: "Closed", value: "CLOSED" },
        ]}
        toolbarActions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="h-3.5 w-3.5" />
            Post New Job
          </Button>
        }
      />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Post New Job / Internship"
        description="New postings are sent to Platform Admin for review before becoming visible to students."
        className="max-w-xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3.5 sm:grid-cols-2">
          <FormField
            label="Job Title"
            htmlFor="job-title"
            required
            error={errors.title?.message}
            className="sm:col-span-2"
          >
            <Input
              id="job-title"
              placeholder="e.g. Junior Full-Stack Engineer"
              {...register("title")}
            />
          </FormField>

          <FormField
            label="Company Name"
            htmlFor="company-name"
            required
            error={errors.companyName?.message}
          >
            <Input id="company-name" {...register("companyName")} />
          </FormField>

          <FormField
            label="Location"
            htmlFor="job-location"
            required
            error={errors.location?.message}
          >
            <Input id="job-location" placeholder="Colombo / Remote" {...register("location")} />
          </FormField>

          <FormField
            label="Employment Type"
            htmlFor="employment-type"
            required
            error={errors.employmentType?.message}
          >
            <Select id="employment-type" {...register("employmentType")}>
              <option value="INTERNSHIP">Internship</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
            </Select>
          </FormField>

          <FormField
            label="Minimum GPA"
            htmlFor="min-gpa"
            required
            error={errors.minGpa?.message}
          >
            <Input id="min-gpa" type="number" step="0.1" min="0" max="4" {...register("minGpa")} />
          </FormField>

          <FormField
            label="Application Deadline"
            htmlFor="job-deadline"
            required
            error={errors.deadline?.message}
          >
            <Input id="job-deadline" type="date" {...register("deadline")} />
          </FormField>

          <FormField
            label="Required Skills (comma-separated)"
            htmlFor="required-skills"
          >
            <Input
              id="required-skills"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="TypeScript, Next.js, SQL"
            />
          </FormField>

          <FormField
            label="Job Description"
            htmlFor="job-description"
            required
            error={errors.description?.message}
            className="sm:col-span-2"
          >
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <RichTextEditor
                  id="job-description"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  placeholder="Describe responsibilities, learning outcomes, and compensation details..."
                />
              )}
            />
          </FormField>

          {/* Custom Screening Questions */}
          <div className="sm:col-span-2 space-y-2.5 rounded-md border border-border bg-muted/20 p-3">
            <p className="text-xs font-medium text-foreground">
              Role-Specific Screening Questions
            </p>
            <p className="text-[11px] text-muted-foreground">
              Add custom questions candidates answer when applying (e.g., right-to-work, shift availability, or lawful background declaration).
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={newQuestionText}
                onChange={(e) => setNewQuestionText(e.target.value)}
                placeholder="e.g. Do you require visa sponsorship to work in the USA / NZ?"
                className="flex-1 bg-card text-xs"
              />
              <Select
                value={newQuestionType}
                onChange={(e) =>
                  setNewQuestionType(e.target.value as "YES_NO" | "TEXT")
                }
                className="w-28 bg-card text-xs"
              >
                <option value="YES_NO">Yes / No</option>
                <option value="TEXT">Short Text</option>
              </Select>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  if (!newQuestionText.trim()) return;
                  setQuestions((prev) => [
                    ...prev,
                    {
                      id: `sq-${Date.now()}`,
                      question: newQuestionText.trim(),
                      type: newQuestionType,
                      required: true,
                    },
                  ]);
                  setNewQuestionText("");
                }}
              >
                Add
              </Button>
            </div>
            {questions.length > 0 ? (
              <div className="space-y-1.5">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center justify-between gap-2 rounded border border-border bg-card px-2.5 py-1.5 text-xs"
                  >
                    <span className="text-foreground">
                      {q.question}{" "}
                      <span className="text-[10px] text-muted-foreground">
                        ({q.type === "YES_NO" ? "Yes/No" : "Text"})
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuestions((prev) => prev.filter((item) => item.id !== q.id))
                      }
                      className="text-muted-foreground hover:text-rose-600"
                      aria-label="Remove question"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={createVacancy.isPending}>
              {createVacancy.isPending ? "Submitting..." : "Submit for Admin Approval"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AdminVacancyApprovalPanel() {
  const user = useAppStore((s) => s.user);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [rejectTarget, setRejectTarget] = useState<Vacancy | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const { data, isLoading } = useVacancies({ search, status });
  const updateStatus = useUpdateVacancyStatus();

  const handleApprove = (vacancy: Vacancy) => {
    updateStatus.mutate({
      id: vacancy.id,
      status: "OPEN",
      approvedBy: user?.fullName ?? "Platform Admin",
    });
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget) return;
    await updateStatus.mutateAsync({
      id: rejectTarget.id,
      status: "REJECTED",
      rejectionReason:
        rejectionReason.trim() || "Did not meet UTC posting guidelines.",
    });
    setRejectTarget(null);
    setRejectionReason("");
  };

  const columns: ColumnDef<Vacancy>[] = [
    {
      key: "title",
      header: "Job Posting",
      cell: (v) => (
        <div>
          <p className="font-medium text-foreground">{v.title}</p>
          <p className="text-xs text-muted-foreground">
            {v.companyName} • {v.location} • Min GPA {v.minGpa.toFixed(1)}
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {v.requiredSkills.slice(0, 3).map((sk) => (
              <Badge key={sk} variant="outline" className="text-[10px]">
                {sk}
              </Badge>
            ))}
          </div>
          {v.status === "REJECTED" && v.rejectionReason ? (
            <p className="mt-1 text-[11px] text-rose-600">
              Rejected: {v.rejectionReason}
            </p>
          ) : null}
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      cell: (v) => <Badge variant="secondary">{v.employmentType}</Badge>,
    },
    {
      key: "deadline",
      header: "Deadline",
      cell: (v) => (
        <span className="text-xs text-muted-foreground">
          {formatDate(v.deadline)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (v) => <StatusBadge status={v.status} />,
    },
    {
      key: "actions",
      header: "Admin Review",
      cell: (v) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {v.status !== "OPEN" ? (
            <Button
              size="xs"
              disabled={updateStatus.isPending}
              onClick={() => handleApprove(v)}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approve
            </Button>
          ) : (
            <span className="text-xs text-emerald-700 font-medium">
              Live for Students
            </span>
          )}
          {v.status !== "REJECTED" ? (
            <Button
              size="xs"
              variant="outline"
              disabled={updateStatus.isPending}
              onClick={() => {
                setRejectTarget(v);
                setRejectionReason("");
              }}
            >
              <XCircle className="h-3.5 w-3.5" />
              Reject
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <DataTable
        data={data?.items ?? []}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search pending or approved jobs..."
        searchValue={search}
        onSearchChange={setSearch}
        filterValue={status}
        onFilterChange={setStatus}
        filterPlaceholder="All statuses"
        filterOptions={[
          { label: "Pending Approval", value: "PENDING_APPROVAL" },
          { label: "Open (Approved)", value: "OPEN" },
          { label: "Rejected", value: "REJECTED" },
        ]}
      />

      <Modal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        title="Reject Job Posting"
        description={
          rejectTarget
            ? `Provide a brief reason for rejecting "${rejectTarget.title}".`
            : undefined
        }
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRejectTarget(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              disabled={updateStatus.isPending}
              onClick={handleConfirmReject}
            >
              Confirm Reject
            </Button>
          </>
        }
      >
        <FormField label="Rejection Reason">
          <Textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="e.g. Missing compensation details or unclear job description."
          />
        </FormField>
      </Modal>
    </div>
  );
}
