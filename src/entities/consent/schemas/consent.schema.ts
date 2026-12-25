import { z } from "zod";

export const consentSchema = z.object({
  purpose: z.string().min(5),
  consentVersion: z.string().min(1),
  status: z.enum(["GRANTED", "PENDING", "WITHDRAWN", "EXPIRED"]),
});
