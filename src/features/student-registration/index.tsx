"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { StudentForm } from "@/src/entities/student";

export function StudentRegistrationPanel({ onSuccess }: { onSuccess?: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Register New Student</CardTitle>
      </CardHeader>
      <CardContent>
        <StudentForm onSuccess={onSuccess} />
      </CardContent>
    </Card>
  );
}
