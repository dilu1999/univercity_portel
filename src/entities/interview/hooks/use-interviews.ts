"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { interviewApi } from "../services/interview-api";
import type { CreateInterviewInput } from "../types/interview.types";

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
