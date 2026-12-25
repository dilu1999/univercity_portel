import { z } from "zod";

export const certificationSchema = z.object({
  title: z.string().min(2, "Certification title is required"),
  issuingOrganization: z.string().min(2, "Issuer is required"),
  issueDate: z.string().min(4, "Issue date is required"),
  expiryDate: z.string().nullable().optional(),
  credentialId: z.string().min(2, "Credential ID is required"),
});

export type CertificationFormValues = z.infer<typeof certificationSchema>;
