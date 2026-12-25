import { z } from "zod";

export const studentSchema = z.object({
  universityId: z.string().min(1, "University is required"),
  facultyId: z.string().min(1, "Faculty is required"),
  departmentId: z.string().min(1, "Department is required"),
  degreeProgrammeId: z.string().min(1, "Degree programme is required"),
  studentNumber: z.string().min(3, "Student number is required"),
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  gpa: z.coerce.number().min(0).max(4.0),
  graduationYear: z.coerce.number().min(2020).max(2035),
});

export type StudentFormValues = z.infer<typeof studentSchema>;
