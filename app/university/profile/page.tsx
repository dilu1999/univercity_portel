"use client";

import { PageHeader } from "@/src/shared/components";
import { UniversityCard, useUniversity } from "@/src/entities/university";
import { UNI_1 } from "@/src/mocks";

export default function UniversityProfilePage() {
  const { data } = useUniversity(UNI_1);
  return (
    <div className="space-y-6">
      <PageHeader title="University Profile" description="Institution details, verification status, and registration info." />
      {data ? <UniversityCard university={data} /> : null}
    </div>
  );
}
