"use client";

import { StudentTable } from "@/src/entities/student";

export function StudentVerificationQueue({ universityId }: { universityId?: string }) {
  return <StudentTable universityId={universityId} showVerifyAction />;
}
