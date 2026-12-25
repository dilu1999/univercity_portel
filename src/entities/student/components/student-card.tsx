"use client";

import { GraduationCap, ShieldCheck } from "lucide-react";
import {
  Avatar,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  StatusBadge,
} from "@/src/shared/components";
import type { Student } from "../types/student.types";

export function StudentCard({ student }: { student: Student }) {
  return (
    <Card className="transition-shadow hover:shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={student.fullName} />
          <div>
            <CardTitle>{student.fullName}</CardTitle>
            <p className="text-xs text-muted-foreground">
              {student.studentNumber} • Class of {student.graduationYear}
            </p>
          </div>
        </div>
        <StatusBadge status={student.verificationStatus} />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <GraduationCap className="h-3.5 w-3.5" />
            GPA: <strong className="text-foreground">{student.gpa.toFixed(2)}</strong>
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            {student.consentGranted ? "Consent Active" : "Consent Pending"}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {student.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
