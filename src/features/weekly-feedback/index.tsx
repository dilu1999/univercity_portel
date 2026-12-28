"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  MessageSquarePlus,
  Star,
  UserCheck,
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
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
} from "@/src/shared/components";
import { formatDate, generateMockId } from "@/src/shared/utils";
import {
  StudentProfile,
  useStudents,
  type Student,
} from "@/src/entities/student";

export interface WeeklyFeedback {
  id: string;
  studentId: string;
  studentName: string;
  studentNumber: string;
  weekLabel: string;
  reviewerName: string;
  reviewerRole: string;
  rating: number;
  summary: string;
  strengths: string;
  actionItems: string;
  createdAt: string;
}

const STORAGE_KEY = "utc_weekly_feedback_v1";

const INITIAL_FEEDBACK: WeeklyFeedback[] = [
  {
    id: "wf-001",
    studentId: "stu-00000001-0000-4000-8000-000000000001",
    studentName: "Kavindu Bandara",
    studentNumber: "CIT-2023-0412",
    weekLabel: "Week 12 · Dec 2026",
    reviewerName: "Dr. Nalin Fernando",
    reviewerRole: "Faculty Advisor",
    rating: 5,
    summary:
      "Completed the Next.js App Router dashboard module ahead of schedule with strong TypeScript coverage.",
    strengths: "Clean component architecture, proactive code reviews.",
    actionItems: "Prepare portfolio case study for frontend interviews.",
    createdAt: "2026-12-22T09:30:00.000Z",
  },
  {
    id: "wf-002",
    studentId: "stu-00000002-0000-4000-8000-000000000002",
    studentName: "Tharushi De Silva",
    studentNumber: "CIT-2023-0529",
    weekLabel: "Week 12 · Dec 2026",
    reviewerName: "Sanduni Jayawardena",
    reviewerRole: "Career Coordinator",
    rating: 5,
    summary:
      "Strong progress on FastAPI data pipeline exercises and mock technical interview performance.",
    strengths: "Analytical problem solving and clear SQL documentation.",
    actionItems: "Add recent ML project link to CV before January deadline.",
    createdAt: "2026-12-21T14:15:00.000Z",
  },
  {
    id: "wf-003",
    studentId: "stu-00000003-0000-4000-8000-000000000003",
    studentName: "Dineth Wickramasinghe",
    studentNumber: "CIT-2024-0118",
    weekLabel: "Week 11 · Dec 2026",
    reviewerName: "Dr. Nalin Fernando",
    reviewerRole: "Faculty Advisor",
    rating: 4,
    summary:
      "Good consistency during embedded systems lab sessions. Profile verification documents submitted.",
    strengths: "Hands-on debugging skills and teamwork.",
    actionItems: "Review GDPR consent settings to enable employer matching.",
    createdAt: "2026-12-15T11:00:00.000Z",
  },
];

function readFeedback(): WeeklyFeedback[] {
  if (typeof window === "undefined") return INITIAL_FEEDBACK;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_FEEDBACK));
      return INITIAL_FEEDBACK;
    }
    const parsed = JSON.parse(raw) as WeeklyFeedback[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_FEEDBACK;
  } catch {
    return INITIAL_FEEDBACK;
  }
}

function saveFeedback(items: WeeklyFeedback[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export function useWeeklyFeedback(studentId?: string) {
  const [items, setItems] = useState<WeeklyFeedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve(readFeedback()).then((data) => {
      if (cancelled) return;
      setItems(
        studentId ? data.filter((item) => item.studentId === studentId) : data,
      );
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [studentId]);

  const addFeedback = useCallback(
    (entry: Omit<WeeklyFeedback, "id" | "createdAt">) => {
      const record: WeeklyFeedback = {
        ...entry,
        id: generateMockId("wf"),
        createdAt: new Date().toISOString(),
      };
      const all = readFeedback();
      const next = [record, ...all];
      saveFeedback(next);
      setItems(
        studentId ? next.filter((item) => item.studentId === studentId) : next,
      );
      return record;
    },
    [studentId],
  );

  return { items, loading, addFeedback };
}

export function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`h-3.5 w-3.5 ${
            idx < rating
              ? "fill-amber-400 text-amber-400"
              : "text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export function StudentProfilePreviewModal({
  student,
  onClose,
}: {
  student: Student | null;
  onClose: () => void;
}) {
  const { items: feedback } = useWeeklyFeedback(student?.id);

  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-3 backdrop-blur-[1px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`${student.fullName} profile`}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-border bg-background p-5 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-foreground">
              Student Profile
            </h2>
            <p className="text-xs text-muted-foreground">
              Verified academic summary and weekly feedback history.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile preview"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          <StudentProfile student={student} />

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[14px]">Weekly Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {feedback.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No weekly feedback recorded for this student yet.
                </p>
              ) : (
                feedback.map((entry) => (
                  <div
                    key={entry.id}
                    className="space-y-2 rounded-md border border-border p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{entry.weekLabel}</Badge>
                        <RatingStars rating={entry.rating} />
                      </div>
                      <span className="text-muted-foreground">
                        {entry.reviewerName} · {formatDate(entry.createdAt)}
                      </span>
                    </div>
                    <p className="text-[13px] text-foreground">{entry.summary}</p>
                    <div className="grid gap-2 pt-1 text-muted-foreground sm:grid-cols-2">
                      <p>
                        <strong className="text-foreground">Strengths:</strong>{" "}
                        {entry.strengths}
                      </p>
                      <p>
                        <strong className="text-foreground">Next steps:</strong>{" "}
                        {entry.actionItems}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export function WeeklyFeedbackPanel({
  studentId,
  allowCreate = false,
}: {
  studentId?: string;
  allowCreate?: boolean;
}) {
  const { items, loading, addFeedback } = useWeeklyFeedback(studentId);
  const { data: studentData } = useStudents({ pageSize: 50 });
  const students = studentData?.items ?? [];

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [formStudentId, setFormStudentId] = useState(
    studentId ?? "stu-00000001-0000-4000-8000-000000000001",
  );
  const [weekLabel, setWeekLabel] = useState("Week 13 · Dec 2026");
  const [reviewerName, setReviewerName] = useState("Dr. Nalin Fernando");
  const [rating, setRating] = useState("5");
  const [summary, setSummary] = useState("");
  const [strengths, setStrengths] = useState("");
  const [actionItems, setActionItems] = useState("");

  function openProfileById(id: string) {
    const match = students.find((s) => s.id === id) ?? null;
    setSelectedStudent(match);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!summary.trim()) return;
    const target = students.find((s) => s.id === formStudentId);
    addFeedback({
      studentId: formStudentId,
      studentName: target?.fullName ?? "Student",
      studentNumber: target?.studentNumber ?? "UTC-STU",
      weekLabel: weekLabel.trim() || "Weekly Review",
      reviewerName: reviewerName.trim() || "Advisor",
      reviewerRole: "Faculty Advisor",
      rating: Number(rating) || 4,
      summary: summary.trim(),
      strengths: strengths.trim() || "Consistent effort.",
      actionItems: actionItems.trim() || "Continue current learning plan.",
    });
    setSummary("");
    setStrengths("");
    setActionItems("");
    setFormOpen(false);
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <div>
            <CardTitle className="text-[15px]">Weekly Feedback</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Click any student name to preview their verified profile and feedback history.
            </p>
          </div>
          {allowCreate ? (
            <Button size="xs" onClick={() => setFormOpen(true)}>
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Add Feedback
            </Button>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-3">
          {loading ? (
            <div className="h-24 animate-pulse rounded-md bg-muted" />
          ) : items.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              No weekly feedback records yet.
            </p>
          ) : (
            items.map((entry) => (
              <div
                key={entry.id}
                className="rounded-md border border-border bg-card p-4 transition-colors hover:bg-muted/20"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={entry.studentName} className="h-9 w-9" />
                    <div>
                      <button
                        type="button"
                        onClick={() => openProfileById(entry.studentId)}
                        className="text-left text-[13px] font-semibold text-foreground hover:text-primary hover:underline"
                      >
                        {entry.studentName}
                      </button>
                      <p className="text-[11px] text-muted-foreground">
                        {entry.studentNumber} · Reviewed by {entry.reviewerName}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      <CalendarDays className="mr-1 h-3 w-3" />
                      {entry.weekLabel}
                    </Badge>
                    <RatingStars rating={entry.rating} />
                  </div>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-foreground">
                  {entry.summary}
                </p>

                <div className="mt-3 grid gap-2 border-t border-border pt-3 text-xs text-muted-foreground sm:grid-cols-2">
                  <p className="inline-flex items-start gap-1.5">
                    <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>
                      <strong className="text-foreground">Strengths:</strong>{" "}
                      {entry.strengths}
                    </span>
                  </p>
                  <p>
                    <strong className="text-foreground">Action items:</strong>{" "}
                    {entry.actionItems}
                  </p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <StudentProfilePreviewModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Add Weekly Feedback"
        description="Record weekly mentor or faculty advisor feedback for a student."
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <FormField label="Student" required>
            <Select
              value={formStudentId}
              onChange={(e) => setFormStudentId(e.target.value)}
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} ({s.studentNumber})
                </option>
              ))}
            </Select>
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Week" required>
              <Input
                value={weekLabel}
                onChange={(e) => setWeekLabel(e.target.value)}
              />
            </FormField>
            <FormField label="Rating (1–5)" required>
              <Select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="5">5 – Excellent</option>
                <option value="4">4 – Strong</option>
                <option value="3">3 – Satisfactory</option>
                <option value="2">2 – Needs Focus</option>
                <option value="1">1 – At Risk</option>
              </Select>
            </FormField>
          </div>
          <FormField label="Reviewer Name" required>
            <Input
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
            />
          </FormField>
          <FormField label="Summary" required>
            <Textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Summarize weekly progress and milestones..."
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Strengths">
              <Input
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
                placeholder="Key strengths observed"
              />
            </FormField>
            <FormField label="Action Items">
              <Input
                value={actionItems}
                onChange={(e) => setActionItems(e.target.value)}
                placeholder="Next week goals"
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Feedback
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
