"use client";

import { useState } from "react";
import { Input, Select } from "@/src/shared/components";
import { StudentCard, useStudents } from "@/src/entities/student";

export function CandidateFilteringPanel() {
  const [skill, setSkill] = useState("");
  const [minGpa, setMinGpa] = useState("0");

  const { data } = useStudents({
    skill: skill || undefined,
    minGpa: Number(minGpa) || undefined,
    status: "VERIFIED",
  });

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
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
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(data?.items ?? []).map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}
