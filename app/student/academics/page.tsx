"use client";

import { Card, CardContent, CardHeader, CardTitle, PageHeader } from "@/src/shared/components";
import { useStudent } from "@/src/entities/student";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentAcademicsPage() {
  const { data: student } = useStudent(DEMO_STUDENT_ID);
  return (
    <div className="space-y-6">
      <PageHeader title="Academic Information" description="Verified degree programme, GPA, and expected graduation." />
      <Card>
        <CardHeader>
          <CardTitle>Academic Record</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Student Number</p>
            <p className="font-medium">{student?.studentNumber ?? "—"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">GPA</p>
            <p className="font-medium">{student ? `${student.gpa.toFixed(2)} / 4.00` : "—"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Graduation Year</p>
            <p className="font-medium">{student?.graduationYear ?? "—"}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
