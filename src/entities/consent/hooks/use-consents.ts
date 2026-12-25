"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UUID } from "@/src/shared/types";
import { consentApi } from "../services/consent-api";
import type { ConsentStatus } from "../types/consent.types";

export function useConsents(studentId?: UUID) {
  return useQuery({
    queryKey: ["consents", studentId],
    queryFn: () => consentApi.list(studentId),
  });
}

export function useUpdateConsent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: UUID; status: ConsentStatus }) =>
      consentApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["consents"] });
    },
  });
}
