"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { studentApi } from "../services/student-api";
import type {
  CreateStudentInput,
  StudentVerificationStatus,
  UpdateStudentInput,
} from "../types/student.types";

export const studentKeys = {
  all: ["students"] as const,
  list: (params: ListQueryParams & { minGpa?: number; skill?: string }) =>
    [...studentKeys.all, "list", params] as const,
  detail: (id: UUID) => [...studentKeys.all, "detail", id] as const,
};

export function useStudents(
  params: ListQueryParams & { minGpa?: number; skill?: string } = {},
) {
  return useQuery({
    queryKey: studentKeys.list(params),
    queryFn: () => studentApi.list(params),
  });
}

export function useCreateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateStudentInput) => studentApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: UUID; input: UpdateStudentInput }) =>
      studentApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
}

export function useVerifyStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      verificationStatus,
    }: {
      id: UUID;
      verificationStatus: StudentVerificationStatus;
    }) => studentApi.updateVerification(id, verificationStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
}
