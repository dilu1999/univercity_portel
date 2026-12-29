"use client";

import { useState } from "react";
import { Eye, MessageSquarePlus, ShieldCheck } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  EmptyState,
  FormField,
  Input,
  Modal,
  PageHeader,
  Select,
  Textarea,
} from "@/src/shared/components";
import { useStudents, type Student } from "@/src/entities/student";
import {
  FullCandidateProfileModal,
  useHrWorkflow,
} from "@/src/features/hr-workflow";
import { useWeeklyFeedback } from "@/src/features/weekly-feedback";

export default function SupervisorDashboardPage() {
  const { data: studentData } = useStudents({ pageSize: 50 });
  const {
    supervisors,
    assignments,
    activeSupervisorId,
    setActiveSupervisor,
  } = useHrWorkflow();
  const { addFeedback } = useWeeklyFeedback();

  const activeSupervisor =
    supervisors.find((s) => s.id === activeSupervisorId) ?? supervisors[0];

  const assignedIds = activeSupervisor
    ? assignments[activeSupervisor.id] ?? []
    : [];

  const assignedStudents = (studentData?.items ?? []).filter((s) =>
    assignedIds.includes(s.id),
  );

  const [viewing, setViewing] = useState<Student | null>(null);
  const [feedbackTarget, setFeedbackTarget] = useState<Student | null>(null);
  const [weekLabel, setWeekLabel] = useState("Week 13 · Dec 2026");
  const [rating, setRating] = useState("5");
  const [summary, setSummary] = useState("");
  const [strengths, setStrengths] = useState("");
  const [actionItems, setActionItems] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  function handleSaveFeedback(e: React.FormEvent) {
    e.preventDefault();
    if (!feedbackTarget || !summary.trim()) return;
    addFeedback({
      studentId: feedbackTarget.id,
      studentName: feedbackTarget.fullName,
      studentNumber: feedbackTarget.studentNumber,
      weekLabel: weekLabel.trim() || "Weekly Review",
      reviewerName: activeSupervisor?.fullName ?? "Supervisor",
      reviewerRole: activeSupervisor?.title ?? "Supervisor",
      rating: Number(rating) || 4,
      summary: summary.trim(),
      strengths: strengths.trim() || "Consistent progress.",
      actionItems: actionItems.trim() || "Continue current objectives.",
    });
    setSavedMsg(`Weekly feedback submitted for ${feedbackTarget.fullName}.`);
    setSummary("");
    setStrengths("");
    setActionItems("");
    setFeedbackTarget(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Supervisor Portal"
        description="View your assigned candidates and submit weekly performance feedback."
        actions={
          <Select
            value={activeSupervisor?.id ?? ""}
            onChange={(e) => setActiveSupervisor(e.target.value)}
            aria-label="Switch active supervisor"
            className="h-9 w-56 text-xs"
          >
            {supervisors.map((sup) => (
              <option key={sup.id} value={sup.id}>
                Viewing as: {sup.fullName}
              </option>
            ))}
          </Select>
        }
      />

      {activeSupervisor ? (
        <Card className="bg-muted/30">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <div className="flex items-center gap-3">
              <Avatar name={activeSupervisor.fullName} className="h-9 w-9" />
              <div>
                <p className="font-semibold text-foreground">
                  {activeSupervisor.fullName}
                </p>
                <p className="text-muted-foreground">
                  {activeSupervisor.title} · {activeSupervisor.department} ·{" "}
                  {activeSupervisor.email}
                </p>
              </div>
            </div>
            <Badge variant="success">
              <ShieldCheck className="mr-1 h-3 w-3" />
              {assignedStudents.length} Assigned Candidates
            </Badge>
          </CardContent>
        </Card>
      ) : null}

      {savedMsg ? (
        <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
          <span>{savedMsg}</span>
          <button
            type="button"
            onClick={() => setSavedMsg(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {assignedStudents.length === 0 ? (
        <EmptyState
          title="No candidates assigned yet"
          description="Ask Company HR to assign candidates to your supervisor account under Company HR → Supervisors."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {assignedStudents.map((stu) => (
            <Card key={stu.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
                <div className="flex items-center gap-3">
                  <Avatar name={stu.fullName} className="h-10 w-10" />
                  <div>
                    <button
                      type="button"
                      onClick={() => setViewing(stu)}
                      className="text-left text-[15px] font-semibold text-foreground hover:text-primary hover:underline"
                    >
                      {stu.fullName}
                    </button>
                    <p className="text-xs text-muted-foreground">
                      {stu.studentNumber} · GPA {stu.gpa.toFixed(2)} · Class of{" "}
                      {stu.graduationYear}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">Assigned</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {stu.skills.map((sk) => (
                    <Badge key={sk} variant="outline" className="text-[11px]">
                      {sk}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => setViewing(stu)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Full Profile
                  </Button>
                  <Button size="xs" onClick={() => setFeedbackTarget(stu)}>
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    Give Weekly Feedback
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <FullCandidateProfileModal
        student={viewing}
        onClose={() => setViewing(null)}
        footerAction={
          viewing ? (
            <Button
              size="sm"
              onClick={() => {
                setFeedbackTarget(viewing);
                setViewing(null);
              }}
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Give Weekly Feedback
            </Button>
          ) : null
        }
      />

      <Modal
        open={Boolean(feedbackTarget)}
        onClose={() => setFeedbackTarget(null)}
        title={
          feedbackTarget
            ? `Weekly Feedback — ${feedbackTarget.fullName}`
            : "Give Weekly Feedback"
        }
        description={`Submitted as ${activeSupervisor?.fullName ?? "Supervisor"}`}
      >
        <form onSubmit={handleSaveFeedback} className="space-y-3">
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
          <FormField label="Summary" required>
            <Textarea
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Share weekly progress, milestones, and observations..."
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Strengths">
              <Input
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
              />
            </FormField>
            <FormField label="Action Items">
              <Input
                value={actionItems}
                onChange={(e) => setActionItems(e.target.value)}
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFeedbackTarget(null)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Submit Feedback
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
