import { z } from "zod";

export const documentSchema = z.object({
  title: z.string().min(2, "Document title is required"),
  documentType: z.enum(["CV", "TRANSCRIPT", "CERTIFICATE", "PORTFOLIO"]),
  accessLevel: z.enum([
    "PRIVATE_OWNER_ONLY",
    "UNIVERSITY_ONLY",
    "PRIVATE_CONSENT_REQUIRED",
  ]),
});

export type DocumentFormValues = z.infer<typeof documentSchema>;
