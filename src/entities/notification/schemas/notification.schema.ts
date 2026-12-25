import { z } from "zod";

export const notificationSchema = z.object({
  title: z.string().min(2),
  message: z.string().min(2),
  category: z.enum([
    "VERIFICATION",
    "RECRUITMENT",
    "INTERVIEW",
    "BILLING",
    "CONSENT",
    "SYSTEM",
  ]),
});
