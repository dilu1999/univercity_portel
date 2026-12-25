import { z } from "zod";

export const recruitmentStageSchema = z.object({
  stage: z.enum([
    "SUBMITTED",
    "UNDER_REVIEW",
    "SHORTLISTED",
    "INTERVIEWING",
    "OFFERED",
    "SELECTED",
    "REJECTED",
  ]),
});
