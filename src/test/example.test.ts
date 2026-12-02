import { describe, expect, it } from "vitest";
import { DEGREE_CATALOG, getDegreeBySlug, getDegreesByStream, isDegreeRouteState } from "@/data/degrees";

describe("degree catalogue", () => {
  it("provides a unique, resolvable detail page slug for every degree", () => {
    const slugs = DEGREE_CATALOG.map((degree) => degree.slug);

    expect(new Set(slugs).size).toBe(DEGREE_CATALOG.length);
    for (const degree of DEGREE_CATALOG) {
      expect(getDegreeBySlug(degree.slug)?.name).toBe(degree.name);
      expect(degree.courses.length).toBeGreaterThan(0);
      expect(degree.syllabus.length).toBeGreaterThan(0);
      expect(degree.hiringAreas.length).toBeGreaterThan(0);
    }
  });

  it("returns only degree options belonging to the selected stream", () => {
    expect(getDegreesByStream("Commerce")).toHaveLength(6);
    expect(getDegreesByStream("Commerce").every((degree) => degree.stream === "Commerce")).toBe(true);
  });

  it("does not resolve unknown degree slugs", () => {
    expect(getDegreeBySlug("not-a-real-degree")).toBeUndefined();
  });
});

describe("degree route state", () => {
  const validState = {
    stream: "Commerce",
    streamResults: [
      { stream: "Commerce", score: 70, emoji: "📊", description: "Accounts, Business, Economics" },
    ],
  };

  it("accepts a valid stream and result list", () => {
    expect(isDegreeRouteState(validState)).toBe(true);
    expect(isDegreeRouteState({ ...validState, selectedDegree: "BBA" })).toBe(true);
  });

  it("rejects unknown streams", () => {
    expect(isDegreeRouteState({ ...validState, stream: "Not a stream" })).toBe(false);
  });

  it("rejects malformed stream results", () => {
    expect(isDegreeRouteState({ ...validState, streamResults: [{ stream: "Commerce" }] })).toBe(false);
  });

  it("rejects an unknown selected degree", () => {
    expect(isDegreeRouteState({ ...validState, selectedDegree: "Not a degree" })).toBe(false);
  });

  it("rejects non-object state", () => {
    expect(isDegreeRouteState(null)).toBe(false);
    expect(isDegreeRouteState("Commerce")).toBe(false);
  });
});
