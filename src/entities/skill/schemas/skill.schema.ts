import { z } from "zod";

export const skillSchema = z.object({
  name: z.string().min(2, "Skill name is required"),
  category: z.enum(["TECHNICAL", "SOFT", "LANGUAGE", "DOMAIN"]),
  proficiency: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"]),
});

export type SkillFormValues = z.infer<typeof skillSchema>;
