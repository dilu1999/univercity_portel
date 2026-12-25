"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams } from "@/src/shared/types";
import { vacancyApi } from "../services/vacancy-api";
import type { CreateVacancyInput } from "../types/vacancy.types";

export const vacancyKeys = {
  all: ["vacancies"] as const,
  list: (params: ListQueryParams) =>
    [...vacancyKeys.all, "list", params] as const,
};

export function useVacancies(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: vacancyKeys.list(params),
    queryFn: () => vacancyApi.list(params),
  });
}

export function useCreateVacancy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateVacancyInput) => vacancyApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
    },
  });
}
