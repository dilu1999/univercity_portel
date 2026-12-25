"use client";

import { useQuery } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { experienceApi } from "../services/experience-api";

export function useExperiences(studentId?: UUID) {
  return useQuery({
    queryKey: ["experiences", studentId],
    queryFn: () => experienceApi.list(studentId),
  });
}
