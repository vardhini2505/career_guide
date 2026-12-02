import { describe, expect, it } from "vitest";
import {
  parseInterviewResponse,
  parseResumeAnalysis,
  parseSkillGapTips,
  readFunctionError,
} from "@/lib/aiSchemas";

describe("AI response parsing", () => {
  it("parses a complete resume analysis", () => {
    const parsed = parseResumeAnalysis({
      skills_found: ["Python", "Communication"],
      skill_scores: [{ name: "Programming", score: 82 }],
      missing_skills: ["SQL"],
      strengths: ["Clear projects"],
      improvements: [{ before: "Worked on a project", after: "Built a project with measurable impact" }],
      overall_score: 74,
      summary: "Solid foundation.",
      career_fit: "Good fit for data roles.",
    });

    expect(parsed).not.toBeNull();
    expect(parsed?.overall_score).toBe(74);
    expect(parsed?.skills_found).toContain("Python");
  });

  it("fills defaults instead of crashing on a partial response", () => {
    const parsed = parseResumeAnalysis({ skills_found: ["Python"], overall_score: "88" });

    expect(parsed).not.toBeNull();
    expect(parsed?.overall_score).toBe(88);
    expect(parsed?.missing_skills).toEqual([]);
    expect(parsed?.improvements).toEqual([]);
    expect(parsed?.career_fit).toBe("");
  });

  it("rejects non-object resume payloads", () => {
    expect(parseResumeAnalysis(null)).toBeNull();
    expect(parseResumeAnalysis("not json")).toBeNull();
    expect(parseResumeAnalysis([])).toBeNull();
  });

  it("rejects blank interview and tips content", () => {
    expect(parseInterviewResponse({ content: "   " })).toBeNull();
    expect(parseInterviewResponse({ content: "Ask me anything" })).toBe("Ask me anything");
    expect(parseSkillGapTips({ content: "Learn SQL first" })).toBe("Learn SQL first");
    expect(parseSkillGapTips({})).toBeNull();
  });

  it("reads an edge-function error message", () => {
    expect(readFunctionError({ error: "Rate limit exceeded" })).toBe("Rate limit exceeded");
    expect(readFunctionError({ error: "" })).toBeNull();
    expect(readFunctionError(null)).toBeNull();
  });
});
