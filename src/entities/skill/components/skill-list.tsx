"use client";

import { CheckCircle2 } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { useStudentSkills } from "../hooks/use-skills";

export function SkillList({ studentId }: { studentId?: string }) {
  const { data = [] } = useStudentSkills(studentId);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills & Proficiency</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {data.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs"
          >
            <span className="font-medium text-foreground">{skill.skillName}</span>
            <Badge variant="outline">{skill.proficiency}</Badge>
            {skill.verified ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
