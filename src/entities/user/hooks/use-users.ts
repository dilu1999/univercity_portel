"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListQueryParams, UUID } from "@/src/shared/types";
import { userApi } from "../services/user-api";
import type { CreateUserInput } from "../types/user.types";

export const userKeys = {
  all: ["users"] as const,
  list: (params: ListQueryParams) => [...userKeys.all, "list", params] as const,
  detail: (id: UUID) => [...userKeys.all, "detail", id] as const,
};

export function useUsers(params: ListQueryParams = {}) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userApi.list(params),
  });
}

export function useUser(id: UUID) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateUserInput) => userApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
