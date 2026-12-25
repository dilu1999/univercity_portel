import { z } from "zod";

export const universitySchema = z.object({
  name: z.string().min(3, "University name is required"),
  code: z.string().min(2, "Short code is required").max(12),
  registrationNumber: z.string().min(3, "Registration number is required"),
  country: z.string().min(2, "Country is required"),
  city: z.string().min(2, "City is required"),
  website: z.string().url("Enter a valid website URL"),
  contactEmail: z.string().email("Enter a valid contact email"),
});

export type UniversityFormValues = z.infer<typeof universitySchema>;
