"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams } from "@/src/shared/types";
import { degreeProgrammeApi } from "../services/degree-programme-api";
import type { CreateDegreeProgrammeInput } from "../types/degree-programme.types";

export const degreeProgrammeKeys = {
  all: ["degree-programmes"] as const,
  list: (params: ListQueryParams) =>
    [...degreeProgrammeKeys.all, "list", params] as const,
};

export function useDegreeProgrammes(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: degreeProgrammeKeys.list(params),
    queryFn: () => degreeProgrammeApi.list(params),
  });
}

export function useCreateDegreeProgramme() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateDegreeProgrammeInput) =>
      degreeProgrammeApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: degreeProgrammeKeys.all });
    },
  });
}
