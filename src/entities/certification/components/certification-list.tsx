"use client";

import { Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, StatusBadge } from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { useCertifications } from "../hooks/use-certifications";

export function CertificationList({ studentId }: { studentId?: string }) {
  const { data = [] } = useCertifications(studentId);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Certifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {data.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col justify-between gap-3 rounded-lg border border-border p-3.5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <p className="font-medium text-foreground">{cert.title}</p>
                <p className="text-xs text-muted-foreground">
                  {cert.issuingOrganization} • Issued {formatDate(cert.issueDate)} • ID: {cert.credentialId}
                </p>
              </div>
            </div>
            <StatusBadge status={cert.verificationStatus} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
