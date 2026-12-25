"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { universityApi } from "../services/university-api";
import type {
  CreateUniversityInput,
  UniversityVerificationStatus,
} from "../types/university.types";

export const universityKeys = {
  all: ["universities"] as const,
  list: (params: ListQueryParams) =>
    [...universityKeys.all, "list", params] as const,
  detail: (id: UUID) => [...universityKeys.all, "detail", id] as const,
};

export function useUniversities(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: universityKeys.list(params),
    queryFn: () => universityApi.list(params),
  });
}

export function useUniversity(id: UUID) {
  return useQuery({
    queryKey: universityKeys.detail(id),
    queryFn: () => universityApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateUniversity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateUniversityInput) => universityApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: universityKeys.all });
    },
  });
}

export function useVerifyUniversity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      verificationStatus,
    }: {
      id: UUID;
      verificationStatus: UniversityVerificationStatus;
    }) => universityApi.updateVerification(id, verificationStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: universityKeys.all });
    },
  });
}
