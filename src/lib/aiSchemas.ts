import { z } from "zod";

const stringArray = z.array(z.string()).catch([]);

const skillScoreSchema = z.object({
  name: z.string(),
  score: z.coerce.number().min(0).max(100),
});

/**
 * Mirrors the JSON contract requested from the `resume-analyze` edge function.
 * Every field has a fallback so a partially malformed model response degrades
 * gracefully instead of crashing the UI.
 */
export const resumeAnalysisSchema = z.object({
  skills_found: stringArray,
  skill_scores: z.array(skillScoreSchema).catch([]),
  missing_skills: stringArray,
  strengths: stringArray,
  improvements: z
    .array(z.object({ before: z.string(), after: z.string() }))
    .catch([]),
  overall_score: z.coerce.number().min(0).max(100).catch(0),
  summary: z.string().catch(""),
  career_fit: z.string().catch(""),
});

export type ResumeAnalysis = z.infer<typeof resumeAnalysisSchema>;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const parseResumeAnalysis = (value: unknown): ResumeAnalysis | null => {
  if (!isRecord(value)) return null;
  const result = resumeAnalysisSchema.safeParse(value);
  return result.success ? result.data : null;
};

export const parseInterviewResponse = (value: unknown): string | null => {
  if (!isRecord(value)) return null;
  return typeof value.content === "string" && value.content.trim().length > 0 ? value.content : null;
};

export const parseSkillGapTips = (value: unknown): string | null => {
  if (!isRecord(value)) return null;
  return typeof value.content === "string" && value.content.trim().length > 0 ? value.content : null;
};

export const readFunctionError = (value: unknown): string | null => {
  if (!isRecord(value)) return null;
  return typeof value.error === "string" && value.error.trim().length > 0 ? value.error : null;
};
