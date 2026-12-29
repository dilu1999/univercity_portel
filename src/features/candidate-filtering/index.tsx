"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, UserPlus } from "lucide-react";
import { Badge, Button, Input, Select } from "@/src/shared/components";
import { StudentCard, useStudents } from "@/src/entities/student";
import { useHrWorkflow } from "@/src/features/hr-workflow";

export function CandidateFilteringPanel() {
  const [skill, setSkill] = useState("");
  const [minGpa, setMinGpa] = useState("0");

  const { data } = useStudents({
    skill: skill || undefined,
    minGpa: Number(minGpa) || undefined,
    status: "VERIFIED",
  });

  const { selectedProfileIds, toggleProfileSelection } = useHrWorkflow();

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid flex-1 gap-3 sm:grid-cols-2">
          <Input
            placeholder="Filter by skill (e.g. TypeScript, Python)..."
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <Select value={minGpa} onChange={(e) => setMinGpa(e.target.value)}>
            <option value="0">Any GPA</option>
            <option value="3.0">GPA 3.0+</option>
            <option value="3.5">GPA 3.5+</option>
            <option value="3.7">GPA 3.7+</option>
          </Select>
        </div>
        <Link href="/company/profiles">
          <Button variant="outline" size="sm">
            Candidate Profiles ({selectedProfileIds.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(data?.items ?? []).map((student) => {
          const isSelected = selectedProfileIds.includes(student.id);
          return (
            <div key={student.id} className="space-y-2">
              <StudentCard student={student} />
              <div className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2">
                <span className="text-[11px] text-muted-foreground">
                  {isSelected ? (
                    <Badge variant="success">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      In Candidate Profiles
                    </Badge>
                  ) : (
                    "Select to move to Profiles"
                  )}
                </span>
                <Button
                  size="xs"
                  variant={isSelected ? "outline" : "default"}
                  onClick={() => toggleProfileSelection(student.id)}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  {isSelected ? "Remove" : "Select"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
