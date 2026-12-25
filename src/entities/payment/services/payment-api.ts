import { mockPayments } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { Payment } from "../types/payment.types";

export const paymentApi = {
  async list(): Promise<Payment[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Payment[]>("/payments");
    }
    return [...mockPayments];
  },
};
