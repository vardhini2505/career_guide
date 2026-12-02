import { describe, expect, it } from "vitest";
import {
  CAREER_TRACKS,
  STREAM_NAMES,
  computeCareerMatches,
  type SkillScore,
} from "@/lib/careers";

const strongTechProfile: SkillScore[] = [
  { category: "Programming", score: 100 },
  { category: "Problem Solving", score: 80 },
  { category: "Data Analysis", score: 90 },
  { category: "Communication", score: 40 },
  { category: "Creativity", score: 40 },
  { category: "Design", score: 30 },
];

describe("career matching", () => {
  it("weights every track to exactly 1 so confidence stays within 0-100", () => {
    for (const track of CAREER_TRACKS) {
      const total = Object.values(track.weights).reduce((sum, weight) => sum + (weight ?? 0), 0);
      expect(total).toBeCloseTo(1, 5);
    }
  });

  it("returns at most five matches sorted by confidence", () => {
    const matches = computeCareerMatches(strongTechProfile);

    expect(matches).toHaveLength(5);
    for (const match of matches) {
      expect(match.confidence).toBeGreaterThanOrEqual(0);
      expect(match.confidence).toBeLessThanOrEqual(100);
    }
    for (let i = 1; i < matches.length; i += 1) {
      expect(matches[i - 1].confidence).toBeGreaterThanOrEqual(matches[i].confidence);
    }
  });

  it("ranks AI/ML first for a strong programming and data profile", () => {
    expect(computeCareerMatches(strongTechProfile)[0].name).toBe("AI / ML Engineer");
  });

  it("falls back to a neutral score when a category is missing", () => {
    const matches = computeCareerMatches([{ category: "Design", score: 100 }]);
    expect(matches).toHaveLength(5);
    expect(matches.every((match) => match.confidence > 0)).toBe(true);
  });

  it("caps the requested number of matches", () => {
    expect(computeCareerMatches(strongTechProfile, 2)).toHaveLength(2);
  });

  it("gives every Class 12 stream at least four career options", () => {
    for (const stream of STREAM_NAMES) {
      const tracks = CAREER_TRACKS.filter((track) => track.streams.includes(stream));
      expect(tracks.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("only recommends careers that fit the selected stream", () => {
    const artsTracks = CAREER_TRACKS.filter((track) => track.streams.includes("Arts / Humanities"));
    const artsNames = artsTracks.map((track) => track.name);

    const matches = computeCareerMatches(strongTechProfile, 10, "Arts / Humanities");

    expect(matches).toHaveLength(artsTracks.length);
    expect(matches.every((match) => artsNames.includes(match.name))).toBe(true);
    expect(matches.some((match) => match.name === "Lawyer")).toBe(true);
  });

  it("falls back to all careers for an unknown stream", () => {
    expect(computeCareerMatches(strongTechProfile, 5, "Unknown Stream")).toHaveLength(5);
  });
});
