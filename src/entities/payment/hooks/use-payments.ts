"use client";

import { useQuery } from "@tanstack/react-query";
import { paymentApi } from "../services/payment-api";

export function usePayments() {
  return useQuery({
    queryKey: ["payments"],
    queryFn: () => paymentApi.list(),
  });
}
