import { z } from "zod";

export const interviewSchema = z.object({
  candidateName: z.string().min(2, "Candidate name is required"),
  vacancyTitle: z.string().min(2, "Vacancy title is required"),
  interviewType: z.enum(["VIDEO", "PHONE", "ONSITE", "TECHNICAL"]),
  scheduledAt: z.string().min(4, "Date and time required"),
  interviewerName: z.string().min(2, "Interviewer name is required"),
});

export type InterviewFormValues = z.infer<typeof interviewSchema>;
