"use client";

import { Lock, Mail } from "lucide-react";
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

export function StudentProfile({ student }: { student: Student }) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={student.fullName} className="h-14 w-14 text-base" />
          <div>
            <CardTitle className="text-lg">{student.fullName}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {student.studentNumber} • Graduating {student.graduationYear}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Mail className="h-3.5 w-3.5" />
              {student.email}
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
      </CardHeader>
      <CardContent className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Cumulative GPA</p>
          <p className="text-lg font-semibold text-foreground">
            {student.gpa.toFixed(2)} / 4.00
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Preferred Roles</p>
          <p className="text-sm font-medium text-foreground">
            {student.careerPreferences.roles.join(", ") || "Not set"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Core Skills</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {student.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
