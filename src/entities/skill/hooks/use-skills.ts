"use client";

import { useQuery } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { skillApi } from "../services/skill-api";

export function useSkills() {
  return useQuery({
    queryKey: ["skills", "catalog"],
    queryFn: () => skillApi.listCatalog(),
  });
}

export function useStudentSkills(studentId?: UUID) {
  return useQuery({
    queryKey: ["skills", "student", studentId],
    queryFn: () => skillApi.listStudentSkills(studentId),
  });
}
