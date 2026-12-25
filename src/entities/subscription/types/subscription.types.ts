import type { BaseEntity, TenantScopedEntity, UUID } from "@/src/shared/types";

export type BillingCycle = "MONTHLY" | "ANNUAL";
export type SubscriptionStatus = "ACTIVE" | "TRIAL" | "PAST_DUE" | "CANCELLED";

export interface SubscriptionPlan extends BaseEntity {
  name: string;
  billingCycle: BillingCycle;
  priceUsd: number;
  maxStudents: number;
  maxCoordinators: number;
  features: string[];
  status: "ACTIVE" | "INACTIVE";
}

export interface Subscription extends TenantScopedEntity {
  universityName: string;
  planId: UUID;
  planName: string;
  billingCycle: BillingCycle;
  amountUsd: number;
  maxStudents: number;
  renewalDate: string;
  status: SubscriptionStatus;
}
