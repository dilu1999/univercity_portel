"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams } from "@/src/shared/types";
import { departmentApi } from "../services/department-api";
import type { CreateDepartmentInput } from "../types/department.types";

export const departmentKeys = {
  all: ["departments"] as const,
  list: (params: ListQueryParams) =>
    [...departmentKeys.all, "list", params] as const,
};

export function useDepartments(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: departmentKeys.list(params),
    queryFn: () => departmentApi.list(params),
  });
}

export function useCreateDepartment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateDepartmentInput) => departmentApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: departmentKeys.all });
    },
  });
}
