"use client";

import { Sparkles } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { useRecruitments } from "@/src/entities/recruitment";

export function CandidateMatchingBoard() {
  const { data } = useRecruitments();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <CardTitle>Top Consent-Verified Matches</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {(data?.items ?? []).map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{item.studentName}</p>
              <p className="text-xs text-muted-foreground">{item.vacancyTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={item.consentVerified ? "success" : "warning"}>
                {item.consentVerified ? "Consent Verified" : "Consent Required"}
              </Badge>
              <Badge variant="info">{item.matchScore}% match</Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
