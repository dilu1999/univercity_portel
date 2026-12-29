"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, UserCheck, UserMinus, UserPlus } from "lucide-react";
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
  PageHeader,
  Select,
} from "@/src/shared/components";
import { useStudents } from "@/src/entities/student";
import { useHrWorkflow } from "@/src/features/hr-workflow";

export default function CompanySupervisorsPage() {
  const { data: studentData } = useStudents({ pageSize: 50 });
  const students = studentData?.items ?? [];

  const {
    supervisors,
    assignments,
    createSupervisor,
    assignCandidate,
    unassignCandidate,
  } = useHrWorkflow();

  const [createOpen, setCreateOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("Senior Engineer");
  const [department, setDepartment] = useState("Engineering");
  const [pickBySup, setPickBySup] = useState<Record<string, string>>({});

  function handleCreateSupervisor(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    createSupervisor({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      title: title.trim() || "Supervisor",
      department: department.trim() || "General",
    });
    setFullName("");
    setEmail("");
    setCreateOpen(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Supervisors & Assignments"
        description="Create candidate supervisors and assign interns/candidates for weekly progress feedback."
        actions={
          <>
            <Link href="/supervisor">
              <Button variant="outline" size="sm">
                Open Supervisor Portal
              </Button>
            </Link>
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              Create Supervisor
            </Button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {supervisors.map((sup) => {
          const assignedIds = assignments[sup.id] ?? [];
          const assignedStudents = students.filter((s) =>
            assignedIds.includes(s.id),
          );
          const unassignedStudents = students.filter(
            (s) => !assignedIds.includes(s.id),
          );
          const chosenId = pickBySup[sup.id] ?? "";

          return (
            <Card key={sup.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
                <div className="flex items-center gap-3">
                  <Avatar name={sup.fullName} className="h-10 w-10" />
                  <div>
                    <CardTitle className="text-[15px]">{sup.fullName}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {sup.title} · {sup.department}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {sup.email}
                    </p>
                  </div>
                </div>
                <Badge variant="default">
                  <UserCheck className="mr-1 h-3 w-3" />
                  {assignedStudents.length} assigned
                </Badge>
              </CardHeader>

              <CardContent className="space-y-3 border-t border-border pt-4">
                <div className="space-y-2">
                  {assignedStudents.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No candidates assigned to this supervisor yet.
                    </p>
                  ) : (
                    assignedStudents.map((stu) => (
                      <div
                        key={stu.id}
                        className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-xs"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            {stu.fullName}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {stu.studentNumber} · GPA {stu.gpa.toFixed(2)}
                          </p>
                        </div>
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() => unassignCandidate(sup.id, stu.id)}
                          title="Unassign candidate"
                        >
                          <UserMinus className="h-3.5 w-3.5 text-rose-600" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>

                {unassignedStudents.length > 0 ? (
                  <div className="flex gap-2 pt-2">
                    <Select
                      value={chosenId}
                      onChange={(e) =>
                        setPickBySup((prev) => ({
                          ...prev,
                          [sup.id]: e.target.value,
                        }))
                      }
                      className="h-8 text-xs"
                    >
                      <option value="">Select candidate to assign...</option>
                      {unassignedStudents.map((stu) => (
                        <option key={stu.id} value={stu.id}>
                          {stu.fullName} ({stu.studentNumber})
                        </option>
                      ))}
                    </Select>
                    <Button
                      size="xs"
                      disabled={!chosenId}
                      onClick={() => {
                        if (!chosenId) return;
                        assignCandidate(sup.id, chosenId);
                        setPickBySup((prev) => ({ ...prev, [sup.id]: "" }));
                      }}
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Assign
                    </Button>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Supervisor"
        description="New supervisors can sign in to the Supervisor Portal to give weekly feedback to their assigned candidates."
      >
        <form onSubmit={handleCreateSupervisor} className="space-y-3">
          <FormField label="Full Name" required>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
            />
          </FormField>
          <FormField label="Email" required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sarah.jenkins@company.example.com"
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Job Title">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </FormField>
            <FormField label="Department">
              <Input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCreateOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Create Supervisor
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
