import { z } from "zod";

export const facultySchema = z.object({
  universityId: z.string().min(1, "University is required"),
  name: z.string().min(2, "Faculty name is required"),
  code: z.string().min(2, "Faculty code is required").max(12),
  deanName: z.string().min(2, "Dean name is required"),
});

export type FacultyFormValues = z.infer<typeof facultySchema>;
