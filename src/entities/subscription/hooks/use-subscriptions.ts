"use client";

import { useQuery } from "@tanstack/react-query";
import { subscriptionApi } from "../services/subscription-api";

export function useSubscriptionPlans() {
  return useQuery({
    queryKey: ["subscription-plans"],
    queryFn: () => subscriptionApi.listPlans(),
  });
}

export function useSubscriptions() {
  return useQuery({
    queryKey: ["subscriptions"],
    queryFn: () => subscriptionApi.list(),
  });
}
