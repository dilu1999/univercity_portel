"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams } from "@/src/shared/types";
import { facultyApi } from "../services/faculty-api";
import type { CreateFacultyInput } from "../types/faculty.types";

export const facultyKeys = {
  all: ["faculties"] as const,
  list: (params: ListQueryParams) =>
    [...facultyKeys.all, "list", params] as const,
};

export function useFaculties(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: facultyKeys.list(params),
    queryFn: () => facultyApi.list(params),
  });
}

export function useCreateFaculty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateFacultyInput) => facultyApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: facultyKeys.all });
    },
  });
}
