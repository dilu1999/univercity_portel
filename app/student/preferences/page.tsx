"use client";

import { Badge, Card, CardContent, CardHeader, CardTitle, PageHeader } from "@/src/shared/components";
import { useStudent } from "@/src/entities/student";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentPreferencesPage() {
  const { data: student } = useStudent(DEMO_STUDENT_ID);
  return (
    <div className="space-y-6">
      <PageHeader title="Career Preferences" description="Target roles, preferred locations, and employment types." />
      <Card>
        <CardHeader>
          <CardTitle>Matching Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Preferred Roles</p>
            <div className="flex flex-wrap gap-1.5">
              {(student?.careerPreferences.roles ?? []).map((r) => (
                <Badge key={r}>{r}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Locations</p>
            <div className="flex flex-wrap gap-1.5">
              {(student?.careerPreferences.locations ?? []).map((l) => (
                <Badge key={l} variant="secondary">{l}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Employment Types</p>
            <div className="flex flex-wrap gap-1.5">
              {(student?.careerPreferences.employmentTypes ?? []).map((t) => (
                <Badge key={t} variant="outline">{t}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
