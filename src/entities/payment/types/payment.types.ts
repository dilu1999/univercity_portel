import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type PaymentMethod = "CARD" | "BANK_TRANSFER" | "INVOICE";
export type PaymentStatus = "PAID" | "PENDING" | "FAILED" | "REFUNDED";

export interface Payment extends TenantScopedEntity {
  subscriptionId: UUID;
  invoiceNumber: string;
  amountUsd: number;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  paidAt: string | null;
  status: PaymentStatus;
}
