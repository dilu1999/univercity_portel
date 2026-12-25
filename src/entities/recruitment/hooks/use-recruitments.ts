"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { recruitmentApi } from "../services/recruitment-api";
import type { RecruitmentStage } from "../types/recruitment.types";

export function useRecruitments(
  params: ListQueryParams & { stage?: RecruitmentStage } = {},
) {
  return useQuery({
    queryKey: ["recruitments", params],
    queryFn: () => recruitmentApi.list(params),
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
