import { describe, expect, it } from "vitest";
import { CAREER_TRACKS } from "@/lib/careers";
import { getRoadmap, hasDedicatedRoadmap } from "@/data/roadmaps";

describe("career roadmaps", () => {
  it("provides a dedicated Class 10 roadmap for every recommended career", () => {
    for (const track of CAREER_TRACKS) {
      expect(hasDedicatedRoadmap(track.name)).toBe(true);

      const roadmap = getRoadmap(track.name);
      expect(roadmap.schoolPrep.length).toBeGreaterThan(0);
      expect(roadmap.steps).toHaveLength(4);

      for (const step of roadmap.steps) {
        expect(step.year.length).toBeGreaterThan(0);
        expect(step.title.length).toBeGreaterThan(0);
        expect(step.items.length).toBeGreaterThan(0);
      }
    }
  });

  it("falls back to the generic roadmap for an unknown career", () => {
    const roadmap = getRoadmap("Unknown Career");
    expect(roadmap.steps).toHaveLength(4);
    expect(roadmap.schoolPrep.length).toBeGreaterThan(0);
    expect(hasDedicatedRoadmap("Unknown Career")).toBe(false);
  });
});
