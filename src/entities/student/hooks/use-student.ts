"use client";

import { useQuery } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { studentApi } from "../services/student-api";
import { studentKeys } from "./use-students";

export function useStudent(id: UUID) {
  return useQuery({
    queryKey: studentKeys.detail(id),
    queryFn: () => studentApi.getById(id),
    enabled: Boolean(id),
  });
}
