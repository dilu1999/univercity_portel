import { z } from "zod";

export const departmentSchema = z.object({
  universityId: z.string().min(1, "University is required"),
  facultyId: z.string().min(1, "Faculty is required"),
  name: z.string().min(2, "Department name is required"),
  code: z.string().min(2, "Department code is required").max(12),
  headName: z.string().min(2, "Head of department is required"),
});

export type DepartmentFormValues = z.infer<typeof departmentSchema>;
