"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarPlus, CheckCircle2, Eye, Trash2 } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  FormField,
  Input,
  Modal,
  PageHeader,
  Select,
  type ColumnDef,
} from "@/src/shared/components";
import { UNI_1 } from "@/src/mocks";
import { useStudents, type Student } from "@/src/entities/student";
import {
  useScheduleInterview,
  type InterviewType,
} from "@/src/entities/interview";
import {
  FullCandidateProfileModal,
  useHrWorkflow,
} from "@/src/features/hr-workflow";

export default function CompanyPipelinePage() {
  const { data } = useStudents({ pageSize: 50 });
  const {
    pipelineCandidateIds,
    removeFromPipeline,
    supervisors,
    assignCandidate,
    getSupervisorForStudent,
  } = useHrWorkflow();
  const scheduleInterview = useScheduleInterview();

  const [viewing, setViewing] = useState<Student | null>(null);
  const [interviewTarget, setInterviewTarget] = useState<Student | null>(null);
  const [vacancyTitle, setVacancyTitle] = useState("Frontend Engineering Intern");
  const [interviewType, setInterviewType] = useState<InterviewType>("VIDEO");
  const [scheduledAt, setScheduledAt] = useState("2027-01-10T10:00");
  const [interviewerName, setInterviewerName] = useState("Daniel Foster");
  const [notice, setNotice] = useState<string | null>(null);

  const pipelineStudents = (data?.items ?? []).filter((s) =>
    pipelineCandidateIds.includes(s.id),
  );

  async function handleSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!interviewTarget) return;
    await scheduleInterview.mutateAsync({
      universityId: UNI_1,
      recruitmentId: "rec-00000001-0000-4000-8000-000000000001",
      candidateName: interviewTarget.fullName,
      vacancyTitle: vacancyTitle.trim() || "Software Engineering Intern",
      interviewType,
      scheduledAt: new Date(scheduledAt).toISOString(),
      interviewerName: interviewerName.trim() || "Daniel Foster",
    });
    setNotice(
      `Interview scheduled for ${interviewTarget.fullName}. View it under Interviews.`,
    );
    setInterviewTarget(null);
  }

  const columns: ColumnDef<Student>[] = [
    {
      key: "candidate",
      header: "Candidate",
      cell: (s) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={s.fullName} className="h-8 w-8" />
          <div>
            <button
              type="button"
              onClick={() => setViewing(s)}
              className="font-medium text-foreground hover:text-primary hover:underline"
            >
              {s.fullName}
            </button>
            <p className="text-[11px] text-muted-foreground">
              {s.studentNumber} · GPA {s.gpa.toFixed(2)}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "skills",
      header: "Skills",
      cell: (s) => (
        <div className="flex flex-wrap gap-1">
          {s.skills.slice(0, 3).map((sk) => (
            <Badge key={sk} variant="secondary">
              {sk}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "supervisor",
      header: "Assigned Supervisor",
      cell: (s) => {
        const assigned = getSupervisorForStudent(s.id);
        return (
          <Select
            value={assigned?.id ?? ""}
            onChange={(e) => {
              if (e.target.value) assignCandidate(e.target.value, s.id);
            }}
            className="h-8 w-44 text-xs"
            aria-label={`Assign supervisor for ${s.fullName}`}
          >
            <option value="">Unassigned</option>
            {supervisors.map((sup) => (
              <option key={sup.id} value={sup.id}>
                {sup.fullName}
              </option>
            ))}
          </Select>
        );
      },
    },
    {
      key: "actions",
      header: "Actions",
      cell: (s) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <Button size="xs" variant="outline" onClick={() => setViewing(s)}>
            <Eye className="h-3.5 w-3.5" />
            Profile
          </Button>
          <Button size="xs" onClick={() => setInterviewTarget(s)}>
            <CalendarPlus className="h-3.5 w-3.5" />
            Schedule Interview
          </Button>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => removeFromPipeline(s.id)}
            title="Remove from pipeline"
          >
            <Trash2 className="h-3.5 w-3.5 text-rose-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruitment Pipeline"
        description="Candidates selected from Candidate Profiles. Schedule interviews and assign supervisors directly."
        actions={
          <Link href="/company/interviews">
            <Button variant="outline" size="sm">
              View Scheduled Interviews
            </Button>
          </Link>
        }
      />

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <DataTable
        data={pipelineStudents}
        columns={columns}
        emptyTitle="Pipeline is empty"
        emptyDescription="Select candidates from Candidate Profiles to move them into your pipeline and schedule interviews."
      />

      <FullCandidateProfileModal
        student={viewing}
        onClose={() => setViewing(null)}
        footerAction={
          viewing ? (
            <Button
              size="sm"
              onClick={() => {
                setInterviewTarget(viewing);
                setViewing(null);
              }}
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              Schedule Interview
            </Button>
          ) : null
        }
      />

      <Modal
        open={Boolean(interviewTarget)}
        onClose={() => setInterviewTarget(null)}
        title={
          interviewTarget
            ? `Schedule Interview — ${interviewTarget.fullName}`
            : "Schedule Interview"
        }
        description="Creates an interview entry visible in Company HR → Interviews."
      >
        <form onSubmit={handleSchedule} className="space-y-3">
          <FormField label="Vacancy Title" required>
            <Input
              value={vacancyTitle}
              onChange={(e) => setVacancyTitle(e.target.value)}
            />
          </FormField>
          <FormField label="Interview Type" required>
            <Select
              value={interviewType}
              onChange={(e) =>
                setInterviewType(e.target.value as InterviewType)
              }
            >
              <option value="VIDEO">Video</option>
              <option value="TECHNICAL">Technical</option>
              <option value="PHONE">Phone</option>
              <option value="ONSITE">Onsite</option>
            </Select>
          </FormField>
          <FormField label="Date & Time" required>
            <Input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
            />
          </FormField>
          <FormField label="Interviewer" required>
            <Input
              value={interviewerName}
              onChange={(e) => setInterviewerName(e.target.value)}
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setInterviewTarget(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={scheduleInterview.isPending}
            >
              {scheduleInterview.isPending ? "Scheduling..." : "Confirm Interview"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
