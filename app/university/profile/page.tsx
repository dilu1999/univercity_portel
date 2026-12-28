"use client";

import { useEffect, useState } from "react";
import { Building2, ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PageHeader,
} from "@/src/shared/components";
import { universityApi, type University } from "@/src/entities/university";

export default function UniversityProfilePage() {
  const [university, setUniversity] = useState<University | null>(null);

  useEffect(() => {
    void universityApi.getById("u-001").then((item) => setUniversity(item));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="University Profile"
        description="Institution details, verification status, and subscription overview."
      />
      {university ? (
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>{university.name}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {university.universityId} • {university.shortName}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant={university.verificationStatus === "verified" ? "success" : "warning"}>
                {university.verificationStatus}
              </Badge>
              <Badge variant={university.subscriptionStatus === "active" ? "success" : "secondary"}>
                {university.subscriptionStatus} plan
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 text-xs text-muted-foreground sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" />
              <span>{university.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" />
              <span>{university.phone || "—"}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {university.city}, {university.country}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5" />
              {university.website ? (
                <a
                  href={university.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  {university.website}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span>—</span>
              )}
            </div>
            <p className="sm:col-span-2 pt-2 text-[13px] text-foreground">
              {university.description}
            </p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
