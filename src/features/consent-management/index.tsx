"use client";

import { ConsentList } from "@/src/entities/consent";

export function ConsentManagementPanel({ studentId }: { studentId?: string }) {
  return <ConsentList studentId={studentId} />;
}
