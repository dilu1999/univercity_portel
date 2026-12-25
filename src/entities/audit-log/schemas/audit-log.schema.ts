import { z } from "zod";

export const auditLogFilterSchema = z.object({
  search: z.string().optional(),
  severity: z.enum(["INFO", "WARNING", "CRITICAL"]).optional(),
});
