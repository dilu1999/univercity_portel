import { z } from "zod";

export const subscriptionSchema = z.object({
  planId: z.string().min(1, "Select a plan"),
  billingCycle: z.enum(["MONTHLY", "ANNUAL"]),
});
