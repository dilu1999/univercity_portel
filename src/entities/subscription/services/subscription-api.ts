import { mockSubscriptionPlans, mockSubscriptions } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { Subscription, SubscriptionPlan } from "../types/subscription.types";

export const subscriptionApi = {
  async listPlans(): Promise<SubscriptionPlan[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<SubscriptionPlan[]>("/subscription-plans");
    }
    return [...mockSubscriptionPlans];
  },

  async list(): Promise<Subscription[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Subscription[]>("/subscriptions");
    }
    return [...mockSubscriptions];
  },
};
