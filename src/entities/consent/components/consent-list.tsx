"use client";

import { ShieldCheck } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  StatusBadge,
  Switch,
} from "@/src/shared/components";
import { formatDate } from "@/src/shared/utils";
import { useConsents, useUpdateConsent } from "../hooks/use-consents";

export function ConsentList({ studentId }: { studentId?: string }) {
  const { data = [] } = useConsents(studentId);
  const updateConsent = useUpdateConsent();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <CardTitle>Data-Sharing Consent Controls</CardTitle>
        </div>
        <p className="text-xs text-muted-foreground">
          University subscriptions never automatically grant company HR access to
          your personal records. You control each data-sharing purpose explicitly.
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {data.map((consent) => {
          const isGranted = consent.status === "GRANTED";
          return (
            <div
              key={consent.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {consent.purpose}
                  </p>
                  <StatusBadge status={consent.status} />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {consent.dataScope.map((scope) => (
                    <Badge key={scope} variant="outline">
                      {scope.replaceAll("_", " ")}
                    </Badge>
                  ))}
                  <span className="text-xs text-muted-foreground">
                    • Version {consent.consentVersion} • Updated{" "}
                    {formatDate(consent.updatedAt)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {isGranted ? "Active" : "Withheld"}
                </span>
                <Switch
                  checked={isGranted}
                  onCheckedChange={(checked) =>
                    updateConsent.mutate({
                      id: consent.id,
                      status: checked ? "GRANTED" : "WITHDRAWN",
                    })
                  }
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
