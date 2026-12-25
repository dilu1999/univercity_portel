import { z } from "zod";

export const experienceSchema = z.object({
  jobTitle: z.string().min(2, "Job title is required"),
  organization: z.string().min(2, "Organization is required"),
  experienceType: z.enum(["WORK", "INTERNSHIP", "VOLUNTEER", "RESEARCH"]),
  startDate: z.string().min(4, "Start date is required"),
  endDate: z.string().nullable().optional(),
  isCurrent: z.boolean().optional(),
  description: z.string().min(10, "Add a brief description"),
});

export type ExperienceFormValues = z.infer<typeof experienceSchema>;
