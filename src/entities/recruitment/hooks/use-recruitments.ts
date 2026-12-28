"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { vacancyKeys } from "@/src/entities/vacancy/hooks/use-vacancies";
import {
  recruitmentApi,
  type ApplyToVacancyInput,
} from "../services/recruitment-api";
import type { RecruitmentStage } from "../types/recruitment.types";

export function useRecruitments(
  params: ListQueryParams & { stage?: RecruitmentStage; studentId?: UUID } = {},
) {
  return useQuery({
    queryKey: ["recruitments", params],
    queryFn: () => recruitmentApi.list(params),
  });
}

export function useApplyToVacancy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ApplyToVacancyInput) => recruitmentApi.apply(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recruitments"] });
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
    },
  });
}

export function useUpdateRecruitmentStage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, stage }: { id: UUID; stage: RecruitmentStage }) =>
      recruitmentApi.updateStage(id, stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recruitments"] });
    },
  });
}
