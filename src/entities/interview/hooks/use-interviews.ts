"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { interviewApi } from "../services/interview-api";
import type {
  CreateInterviewInput,
  InterviewResult,
  InterviewStatus,
} from "../types/interview.types";

export function useInterviews() {
  return useQuery({
    queryKey: ["interviews"],
    queryFn: () => interviewApi.list(),
  });
}

export function useScheduleInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateInterviewInput) => interviewApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interviews"] });
    },
  });
}

export function useUpdateInterviewNotes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      patch,
    }: {
      id: UUID;
      patch: {
        minutes?: string;
        result?: InterviewResult;
        status?: InterviewStatus;
        documents?: string[];
      };
    }) => interviewApi.updateNotes(id, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interviews"] });
    },
  });
}
