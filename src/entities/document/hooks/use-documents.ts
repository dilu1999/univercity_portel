"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { documentApi } from "../services/document-api";

export function useDocuments(studentId?: UUID) {
  return useQuery({
    queryKey: ["documents", studentId],
    queryFn: () => documentApi.list(studentId),
  });
}

export function useUploadDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: documentApi.uploadMock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}
