"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock3,
  Eye,
  ShieldCheck,
  Star,
  Users,
  XCircle,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  DataTable,
  Modal,
  Select,
  StatusBadge,
  type ColumnDef,
} from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { useVacancies } from "@/src/entities/vacancy";
import { useStudent } from "@/src/entities/student";
import {
  useRecruitments,
  useUpdateRecruitmentStage,
  type Recruitment,
  type RecruitmentStage,
} from "@/src/entities/recruitment";

export function CompanyApplicantsPanel() {
  const [search, setSearch] = useState("");
  const [selectedVacancyId, setSelectedVacancyId] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const [viewing, setViewing] = useState<Recruitment | null>(null);

  const { data: recruitmentData, isLoading } = useRecruitments({
    search,
    stage: (selectedStage || undefined) as RecruitmentStage | undefined,
  });
  const { data: vacancyData } = useVacancies({ pageSize: 50 });
  const stageMutation = useUpdateRecruitmentStage();

  const allItems = useMemo(
    () => recruitmentData?.items ?? [],
    [recruitmentData?.items],
  );

  const filteredItems = useMemo(
    () =>
      allItems.filter(
        (r) => !selectedVacancyId || r.vacancyId === selectedVacancyId,
      ),
    [allItems, selectedVacancyId],
  );

  const stats = useMemo(
    () => ({
      total: allItems.length,
      submitted: allItems.filter((r) => r.stage === "SUBMITTED").length,
      shortlisted: allItems.filter((r) => r.stage === "SHORTLISTED").length,
      interviewing: allItems.filter((r) => r.stage === "INTERVIEWING").length,
    }),
    [allItems],
  );

  const columns: ColumnDef<Recruitment>[] = [
    {
      key: "candidate",
      header: "Candidate",
      cell: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.studentName} className="h-8 w-8" />
          <div>
            <button
              type="button"
              onClick={() => setViewing(r)}
              className="font-medium text-foreground hover:text-primary"
            >
              {r.studentName}
            </button>
            <p className="text-[11px] text-muted-foreground">
              Applied {formatDate(r.createdAt)}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "vacancy",
      header: "Applied Job",
      cell: (r) => (
        <span className="text-[13px] font-medium text-foreground">
          {r.vacancyTitle}
        </span>
      ),
    },
    {
      key: "match",
      header: "Match",
      cell: (r) => <Badge variant="info">{r.matchScore}%</Badge>,
    },
    {
      key: "consent",
      header: "GDPR Consent",
      cell: (r) => (
        <Badge variant={r.consentVerified ? "success" : "warning"}>
          {r.consentVerified ? "Verified" : "Pending"}
        </Badge>
      ),
    },
    {
      key: "stage",
      header: "Stage",
      cell: (r) => <StatusBadge status={r.stage} />,
    },
    {
      key: "actions",
      header: "Actions",
      cell: (r) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            size="xs"
            variant="outline"
            onClick={() => setViewing(r)}
            title="View candidate details"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </Button>
          {r.stage !== "SHORTLISTED" &&
          r.stage !== "INTERVIEWING" &&
          r.stage !== "SELECTED" &&
          r.stage !== "REJECTED" ? (
            <Button
              size="xs"
              variant="outline"
              disabled={stageMutation.isPending}
              onClick={() =>
                stageMutation.mutate({ id: r.id, stage: "SHORTLISTED" })
              }
            >
              Shortlist
            </Button>
          ) : null}
          {r.stage !== "INTERVIEWING" &&
          r.stage !== "SELECTED" &&
          r.stage !== "REJECTED" ? (
            <Button
              size="xs"
              disabled={stageMutation.isPending}
              onClick={() =>
                stageMutation.mutate({ id: r.id, stage: "INTERVIEWING" })
              }
            >
              Interview
            </Button>
          ) : null}
          {r.stage === "INTERVIEWING" ? (
            <Button
              size="xs"
              disabled={stageMutation.isPending}
              onClick={() =>
                stageMutation.mutate({ id: r.id, stage: "SELECTED" })
              }
            >
              Select
            </Button>
          ) : null}
          {r.stage !== "REJECTED" && r.stage !== "SELECTED" ? (
            <Button
              size="xs"
              variant="ghost"
              disabled={stageMutation.isPending}
              onClick={() =>
                stageMutation.mutate({ id: r.id, stage: "REJECTED" })
              }
              title="Reject application"
            >
              <XCircle className="h-3.5 w-3.5 text-rose-600" />
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Total Applications
              </p>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                New / Submitted
              </p>
              <Clock3 className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {stats.submitted}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Shortlisted
              </p>
              <Star className="h-4 w-4 text-sky-600" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {stats.shortlisted}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                In Interview
              </p>
              <Calendar className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {stats.interviewing}
            </p>
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={filteredItems}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search applicant name or job title..."
        searchValue={search}
        onSearchChange={setSearch}
        filterValue={selectedStage}
        onFilterChange={setSelectedStage}
        filterPlaceholder="All stages"
        filterOptions={[
          { label: "Submitted", value: "SUBMITTED" },
          { label: "Under Review", value: "UNDER_REVIEW" },
          { label: "Shortlisted", value: "SHORTLISTED" },
          { label: "Interviewing", value: "INTERVIEWING" },
          { label: "Offered", value: "OFFERED" },
          { label: "Selected", value: "SELECTED" },
          { label: "Rejected", value: "REJECTED" },
        ]}
        toolbarActions={
          <Select
            value={selectedVacancyId}
            onChange={(e) => setSelectedVacancyId(e.target.value)}
            aria-label="Filter by vacancy"
            className="w-full sm:w-56"
          >
            <option value="">All Job Postings</option>
            {(vacancyData?.items ?? []).map((v) => (
              <option key={v.id} value={v.id}>
                {v.title}
              </option>
            ))}
          </Select>
        }
        emptyTitle="No applicants yet"
        emptyDescription="When students apply to your approved job postings, they will appear here with verified consent."
      />

      <ApplicantDetailModal
        recruitment={viewing}
        onClose={() => setViewing(null)}
        onStageChange={(id, stage) => {
          stageMutation.mutate({ id, stage });
          setViewing((prev) => (prev && prev.id === id ? { ...prev, stage } : prev));
        }}
      />
    </div>
  );
}

function ApplicantDetailModal({
  recruitment,
  onClose,
  onStageChange,
}: {
  recruitment: Recruitment | null;
  onClose: () => void;
  onStageChange: (id: string, stage: RecruitmentStage) => void;
}) {
  const { data: student } = useStudent(recruitment?.studentId ?? "");

  if (!recruitment) return null;

  return (
    <Modal
      open={Boolean(recruitment)}
      onClose={onClose}
      title={recruitment.studentName}
      description={`Applied for ${recruitment.vacancyTitle} on ${formatDate(recruitment.createdAt)}`}
      className="max-w-lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          {recruitment.stage !== "SHORTLISTED" &&
          recruitment.stage !== "SELECTED" ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStageChange(recruitment.id, "SHORTLISTED")}
            >
              Shortlist
            </Button>
          ) : null}
          {recruitment.stage !== "INTERVIEWING" &&
          recruitment.stage !== "SELECTED" ? (
            <Button
              size="sm"
              onClick={() => onStageChange(recruitment.id, "INTERVIEWING")}
            >
              Move to Interview
            </Button>
          ) : null}
        </>
      }
    >
      <div className="space-y-4 text-[13px]">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={recruitment.stage} />
          <Badge variant="info">{recruitment.matchScore}% match</Badge>
          <Badge variant={recruitment.consentVerified ? "success" : "warning"}>
            <ShieldCheck className="mr-1 h-3 w-3" />
            {recruitment.consentVerified
              ? "GDPR Consent Verified"
              : "Consent Pending"}
          </Badge>
        </div>

        {recruitment.consentVerified && student ? (
          <div className="space-y-3 rounded-md border border-border bg-muted/30 p-3.5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-muted-foreground">University ID</p>
                <p className="font-medium text-foreground">
                  {student.studentNumber}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">GPA</p>
                <p className="font-medium text-foreground">
                  {student.gpa.toFixed(2)} / 4.00
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Graduation Year</p>
                <p className="font-medium text-foreground">
                  {student.graduationYear}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Verification</p>
                <p className="inline-flex items-center gap-1 font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {student.verificationStatus}
                </p>
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs text-muted-foreground">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {student.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Contact Email</p>
              <p className="text-xs font-medium text-foreground">
                {student.email}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            Student has not granted active data-sharing consent. Personal
            details remain hidden in compliance with GDPR.
          </div>
        )}
      </div>
    </Modal>
  );
}
