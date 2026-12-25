"use client";

import { useQuery } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { certificationApi } from "../services/certification-api";

export function useCertifications(studentId?: UUID) {
  return useQuery({
    queryKey: ["certifications", studentId],
    queryFn: () => certificationApi.list(studentId),
  });
}
