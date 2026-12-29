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
  const [location, setLocation] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [empType, setEmpType] = useState("");

  const { data } = useStudents({
    skill: skill || undefined,
    minGpa: Number(minGpa) || undefined,
    status: "VERIFIED",
  });

  const { selectedProfileIds, toggleProfileSelection } = useHrWorkflow();

  const filtered = (data?.items ?? []).filter((s) => {
    const matchLoc =
      !location ||
      s.careerPreferences.locations.some((loc) =>
        loc.toLowerCase().includes(location.toLowerCase()),
      );
    const matchYear = !gradYear || String(s.graduationYear) === gradYear;
    const matchType =
      !empType ||
      s.careerPreferences.employmentTypes.includes(
        empType as "INTERNSHIP" | "FULL_TIME" | "PART_TIME" | "CONTRACT",
      );
    return matchLoc && matchYear && matchType;
  });

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-lg border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-muted-foreground">
            Filter verified candidates by skill, GPA, country/location, graduation year, and job type.
          </p>
          <Link href="/company/profiles">
            <Button variant="outline" size="xs">
              Candidate Profiles ({selectedProfileIds.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <Input
            placeholder="Skill (e.g. TypeScript)..."
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <Select value={minGpa} onChange={(e) => setMinGpa(e.target.value)}>
            <option value="0">Any GPA</option>
            <option value="3.0">GPA 3.0+</option>
            <option value="3.5">GPA 3.5+</option>
            <option value="3.7">GPA 3.7+</option>
          </Select>
          <Select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Countries / Locations</option>
            <option value="USA">USA</option>
            <option value="NZ">New Zealand</option>
            <option value="Remote">Remote</option>
          </Select>
          <Select value={gradYear} onChange={(e) => setGradYear(e.target.value)}>
            <option value="">Any Grad Year</option>
            <option value="2027">Class of 2027</option>
            <option value="2028">Class of 2028</option>
          </Select>
          <Select value={empType} onChange={(e) => setEmpType(e.target.value)}>
            <option value="">Any Job Type</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="FULL_TIME">Full Time</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((student) => {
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
