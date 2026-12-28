"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { vacancyApi } from "../services/vacancy-api";
import type { CreateVacancyInput, VacancyStatus } from "../types/vacancy.types";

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

export function useUpdateVacancyStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      approvedBy,
      rejectionReason,
    }: {
      id: UUID;
      status: VacancyStatus;
      approvedBy?: string;
      rejectionReason?: string;
    }) =>
      vacancyApi.updateStatus(id, status, { approvedBy, rejectionReason }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
    },
  });
}
