"use client";

import * as React from "react";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Star,
  X,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  StatusBadge,
} from "@/src/shared/components";
import { formatDate, generateMockId } from "@/src/shared/utils";
import type { Student } from "@/src/entities/student";
import { RatingStars, useWeeklyFeedback } from "@/src/features/weekly-feedback";

export interface Supervisor {
  id: string;
  fullName: string;
  email: string;
  title: string;
  department: string;
  createdAt: string;
}

export interface HrWorkflowState {
  selectedProfileIds: string[];
  pipelineCandidateIds: string[];
  supervisors: Supervisor[];
  assignments: Record<string, string[]>;
  activeSupervisorId: string;
}

const STORAGE_KEY = "utc_hr_workflow_v1";

const DEFAULT_STATE: HrWorkflowState = {
  selectedProfileIds: [
    "stu-00000001-0000-4000-8000-000000000001",
    "stu-00000002-0000-4000-8000-000000000002",
  ],
  pipelineCandidateIds: [
    "stu-00000001-0000-4000-8000-000000000001",
  ],
  supervisors: [
    {
      id: "sup-001",
      fullName: "Rachel Adams",
      email: "rachel.adams@cloudaxis.example.com",
      title: "Engineering Lead",
      department: "Platform Engineering",
      createdAt: "2026-12-01T09:00:00.000Z",
    },
    {
      id: "sup-002",
      fullName: "David Wilson",
      email: "david.wilson@cloudaxis.example.com",
      title: "Data Science Manager",
      department: "Analytics & AI",
      createdAt: "2026-12-05T09:00:00.000Z",
    },
  ],
  assignments: {
    "sup-001": ["stu-00000001-0000-4000-8000-000000000001"],
    "sup-002": ["stu-00000002-0000-4000-8000-000000000002"],
  },
  activeSupervisorId: "sup-001",
};

const listeners = new Set<() => void>();
function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function readRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeState(next: HrWorkflowState) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }
  listeners.forEach((fn) => fn());
}

function parseState(raw: string | null): HrWorkflowState {
  if (!raw || raw === "__SSR__") return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<HrWorkflowState>;
    return {
      selectedProfileIds: Array.isArray(parsed.selectedProfileIds)
        ? parsed.selectedProfileIds
        : DEFAULT_STATE.selectedProfileIds,
      pipelineCandidateIds: Array.isArray(parsed.pipelineCandidateIds)
        ? parsed.pipelineCandidateIds
        : DEFAULT_STATE.pipelineCandidateIds,
      supervisors:
        Array.isArray(parsed.supervisors) && parsed.supervisors.length > 0
          ? parsed.supervisors
          : DEFAULT_STATE.supervisors,
      assignments: parsed.assignments ?? DEFAULT_STATE.assignments,
      activeSupervisorId:
        parsed.activeSupervisorId ?? DEFAULT_STATE.activeSupervisorId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useHrWorkflow() {
  const raw = React.useSyncExternalStore(subscribe, readRaw, () => "__SSR__");
  const state = React.useMemo(() => parseState(raw), [raw]);

  const toggleProfileSelection = React.useCallback((studentId: string) => {
    const current = parseState(readRaw());
    const exists = current.selectedProfileIds.includes(studentId);
    writeState({
      ...current,
      selectedProfileIds: exists
        ? current.selectedProfileIds.filter((id) => id !== studentId)
        : [studentId, ...current.selectedProfileIds],
    });
  }, []);

  const addToPipeline = React.useCallback((studentId: string) => {
    const current = parseState(readRaw());
    if (current.pipelineCandidateIds.includes(studentId)) return;
    writeState({
      ...current,
      selectedProfileIds: current.selectedProfileIds.includes(studentId)
        ? current.selectedProfileIds
        : [studentId, ...current.selectedProfileIds],
      pipelineCandidateIds: [studentId, ...current.pipelineCandidateIds],
    });
  }, []);

  const removeFromPipeline = React.useCallback((studentId: string) => {
    const current = parseState(readRaw());
    writeState({
      ...current,
      pipelineCandidateIds: current.pipelineCandidateIds.filter(
        (id) => id !== studentId,
      ),
    });
  }, []);

  const createSupervisor = React.useCallback(
    (input: Omit<Supervisor, "id" | "createdAt">) => {
      const current = parseState(readRaw());
      const supervisor: Supervisor = {
        ...input,
        id: generateMockId("sup"),
        createdAt: new Date().toISOString(),
      };
      writeState({
        ...current,
        supervisors: [supervisor, ...current.supervisors],
        assignments: { ...current.assignments, [supervisor.id]: [] },
      });
      return supervisor;
    },
    [],
  );

  const assignCandidate = React.useCallback(
    (supervisorId: string, studentId: string) => {
      const current = parseState(readRaw());
      const existing = current.assignments[supervisorId] ?? [];
      if (existing.includes(studentId)) return;
      writeState({
        ...current,
        assignments: {
          ...current.assignments,
          [supervisorId]: [...existing, studentId],
        },
      });
    },
    [],
  );

  const unassignCandidate = React.useCallback(
    (supervisorId: string, studentId: string) => {
      const current = parseState(readRaw());
      const existing = current.assignments[supervisorId] ?? [];
      writeState({
        ...current,
        assignments: {
          ...current.assignments,
          [supervisorId]: existing.filter((id) => id !== studentId),
        },
      });
    },
    [],
  );

  const setActiveSupervisor = React.useCallback((supervisorId: string) => {
    const current = parseState(readRaw());
    writeState({ ...current, activeSupervisorId: supervisorId });
  }, []);

  const getSupervisorForStudent = React.useCallback(
    (studentId: string): Supervisor | null => {
      const entry = Object.entries(state.assignments).find(([, ids]) =>
        ids.includes(studentId),
      );
      if (!entry) return null;
      return state.supervisors.find((s) => s.id === entry[0]) ?? null;
    },
    [state.assignments, state.supervisors],
  );

  return {
    ...state,
    toggleProfileSelection,
    addToPipeline,
    removeFromPipeline,
    createSupervisor,
    assignCandidate,
    unassignCandidate,
    setActiveSupervisor,
    getSupervisorForStudent,
  };
}

/**
 * Displays the complete student profile details for HR and Supervisors.
 */
export function FullCandidateProfileModal({
  student,
  onClose,
  footerAction,
}: {
  student: Student | null;
  onClose: () => void;
  footerAction?: React.ReactNode;
}) {
  const { items: feedback } = useWeeklyFeedback(student?.id);

  if (!student) return null;

  const isPrimaryStudent =
    student.id === "stu-00000001-0000-4000-8000-000000000001";

  const projects = isPrimaryStudent
    ? [
        {
          title: "University Talent Connect Portal",
          date: "Dec 2026",
          stack: "Next.js · TypeScript · Tailwind · Zustand",
          url: "https://github.com/example/utc-portal",
          description:
            "GDPR-first multi-portal SaaS dashboard connecting US and New Zealand universities, students, and employers.",
        },
        {
          title: "Campus Placement Analytics API",
          date: "Sep 2026",
          stack: "Python · FastAPI · PostgreSQL · Docker",
          url: "https://github.com/example/placement-api",
          description:
            "REST API tracking student verification, skill matching scores, and recruitment stages.",
        },
      ]
    : [
        {
          title: `${student.skills[0] ?? "Software"} Capstone Project`,
          date: "Nov 2026",
          stack: student.skills.join(" · "),
          url: "https://github.com/example/capstone",
          description: `Academic capstone applying ${student.skills.slice(0, 3).join(", ")} to solve real-world industry challenges.`,
        },
      ];

  const experiences = isPrimaryStudent
    ? [
        {
          title: "Software Engineering Intern",
          org: "NovaSoft Labs (Seattle, USA)",
          date: "May 2026 - Present",
          type: "Internship",
          description:
            "Built reusable React & Next.js dashboard modules, Zod validation schemas, and REST API integrations.",
        },
        {
          title: "Peer Programming Mentor",
          org: "University of Cincinnati",
          date: "Jan 2026 - Apr 2026",
          type: "Part-time",
          description:
            "Mentored first-year computing undergraduates in data structures, debugging, and Git workflows.",
        },
      ]
    : [
        {
          title: `${student.careerPreferences.roles[0] ?? "Engineering"} Intern`,
          org: student.careerPreferences.locations[0] ?? "Partner University Lab",
          date: "Jun 2026 - Nov 2026",
          type: "Internship",
          description: `Hands-on experience with ${student.skills.slice(0, 3).join(", ")} supporting agile delivery teams.`,
        },
      ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-3 backdrop-blur-[1px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`${student.fullName} full profile`}
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-border bg-background p-5 shadow-2xl"
      >
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-foreground">
              Full Candidate Profile
            </h2>
            <p className="text-xs text-muted-foreground">
              Complete verified profile, portfolio, experiences, education, and weekly feedback.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full profile"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Header Banner */}
          <Card className="overflow-hidden">
            <div className="flex flex-col gap-4 bg-gradient-to-r from-sky-50/80 via-indigo-50/50 to-emerald-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar
                  name={student.fullName}
                  className="h-14 w-14 border-2 border-white bg-primary/10 text-base font-semibold text-primary shadow-sm"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {student.fullName}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {student.careerPreferences.locations.join(", ") || "Flexible"}
                    {" · "}
                    {student.studentNumber}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    {student.consentGranted ? student.email : "Hidden (Consent Required)"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={student.verificationStatus} />
                <Badge variant={student.consentGranted ? "success" : "warning"}>
                  <Lock className="mr-1 h-3 w-3" />
                  {student.consentGranted ? "Consent Granted" : "Consent Required"}
                </Badge>
              </div>
            </div>
          </Card>

          {/* About + Skills */}
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                  About
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-muted-foreground">
                Verified candidate pursuing graduate roles in{" "}
                <strong className="text-foreground">
                  {student.careerPreferences.roles.join(", ") || "Software Engineering"}
                </strong>
                . Graduating in <strong className="text-foreground">{student.graduationYear}</strong> with a cumulative GPA of{" "}
                <strong className="text-foreground">{student.gpa.toFixed(2)} / 4.00</strong>.
              </CardContent>
            </Card>
            <Card className="lg:col-span-5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                  Skills & Proficiencies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {student.skills.map((skill, idx) => (
                  <div key={skill} className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-normal">
                      {skill}
                    </Badge>
                    <div className="inline-flex items-center gap-0.5">
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`h-3 w-3 ${
                            n <= (idx < 2 ? 3 : 2)
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Interests */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                Interested In Projects Like
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {(student.careerPreferences.roles.length
                ? student.careerPreferences.roles
                : ["Full-Stack Development", "Data Engineering"]
              ).map((role) => (
                <span
                  key={role}
                  className="inline-flex rounded-full border border-amber-300 bg-amber-50/70 px-3 py-1 text-xs font-medium text-amber-900"
                >
                  {role}
                </span>
              ))}
            </CardContent>
          </Card>

          {/* Portfolio & Projects */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                Portfolio and Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {projects.map((p) => (
                <div
                  key={p.title}
                  className="flex gap-3 rounded-lg border border-border p-3 text-xs"
                >
                  <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-primary">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="font-semibold text-foreground">{p.title}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {p.date} ·{" "}
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-primary hover:underline"
                      >
                        GitHub <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </p>
                    <p className="text-[11px] text-muted-foreground">{p.stack}</p>
                    <p className="text-foreground/85">{p.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Experiences */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                Experiences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.title} className="flex items-start gap-3 text-xs">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {exp.title}{" "}
                      <span className="font-normal text-muted-foreground">
                        · {exp.date}
                      </span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {exp.org} · {exp.type}
                    </p>
                    <p className="mt-1 text-foreground/85">{exp.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-start gap-3 text-xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-rose-600 text-white">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {student.studentNumber.startsWith("UOA")
                    ? "University of Auckland (New Zealand)"
                    : student.studentNumber.startsWith("UW")
                      ? "University of Washington (USA)"
                      : "University of Cincinnati (USA)"}
                  {" · "}
                  <span className="font-normal text-muted-foreground">
                    Class of {student.graduationYear}
                  </span>
                </p>
                <p className="text-[11px] text-muted-foreground">
                  BSc (Hons) Computer Science · Cumulative GPA{" "}
                  {student.gpa.toFixed(2)} / 4.00
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Feedback */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider">
                Weekly Feedback History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              {feedback.length === 0 ? (
                <p className="text-muted-foreground">No weekly feedback recorded yet.</p>
              ) : (
                feedback.map((entry) => (
                  <div key={entry.id} className="rounded-md border border-border p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{entry.weekLabel}</Badge>
                        <RatingStars rating={entry.rating} />
                      </div>
                      <span className="text-muted-foreground">
                        {entry.reviewerName} · {formatDate(entry.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-foreground">{entry.summary}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Strengths: {entry.strengths}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          {footerAction}
        </div>
      </section>
    </div>
  );
}
