import { z } from "zod";

export const userSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  role: z.enum([
    "PLATFORM_ADMIN",
    "PLATFORM_SUPPORT",
    "UNIVERSITY_ADMIN",
    "UNIVERSITY_COORDINATOR",
    "FACULTY_ADVISOR",
    "STUDENT",
    "COMPANY_ADMIN",
    "COMPANY_HR",
  ]),
  universityId: z.string().nullable().optional(),
  accountStatus: z.enum(["ACTIVE", "INVITED", "SUSPENDED", "INACTIVE"]).optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;
