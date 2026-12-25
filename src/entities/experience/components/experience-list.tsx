"use client";

import { Briefcase } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { useExperiences } from "../hooks/use-experiences";

export function ExperienceList({ studentId }: { studentId?: string }) {
  const { data = [] } = useExperiences(studentId);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Experience & Internships</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.map((exp) => (
          <div
            key={exp.id}
            className="flex items-start gap-3 rounded-lg border border-border p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Briefcase className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-foreground">{exp.jobTitle}</p>
                <Badge variant="secondary">{exp.experienceType}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {exp.organization} • {formatDate(exp.startDate)} –{" "}
                {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
              </p>
              <p className="text-sm text-muted-foreground">{exp.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
