import { z } from "zod";

export const paymentSchema = z.object({
  invoiceNumber: z.string().min(3),
  amountUsd: z.coerce.number().positive(),
  paymentMethod: z.enum(["CARD", "BANK_TRANSFER", "INVOICE"]),
});
