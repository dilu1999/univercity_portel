import { z } from "zod";

export const degreeProgrammeSchema = z.object({
  universityId: z.string().min(1, "University is required"),
  departmentId: z.string().min(1, "Department is required"),
  title: z.string().min(3, "Programme title is required"),
  code: z.string().min(2, "Programme code is required").max(16),
  level: z.enum(["DIPLOMA", "BACHELOR", "MASTER", "DOCTORATE"]),
  durationYears: z.coerce.number().min(1).max(8),
  credits: z.coerce.number().min(30).max(240),
});

export type DegreeProgrammeFormValues = z.infer<typeof degreeProgrammeSchema>;
