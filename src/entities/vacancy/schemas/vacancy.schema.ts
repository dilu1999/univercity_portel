import { z } from "zod";

export const vacancySchema = z.object({
  title: z.string().min(3, "Vacancy title is required"),
  companyName: z.string().min(2, "Company name is required"),
  location: z.string().min(2, "Location is required"),
  employmentType: z.enum(["INTERNSHIP", "FULL_TIME", "PART_TIME", "CONTRACT"]),
  description: z.string().min(10, "Add a job description"),
  minGpa: z.coerce.number().min(0).max(4.0),
  deadline: z.string().min(4, "Application deadline is required"),
});

export type VacancyFormValues = z.infer<typeof vacancySchema>;
