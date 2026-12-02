import { beforeEach, describe, expect, it } from "vitest";
import {
  clearFunnelProgress,
  emptyFunnelProgress,
  FUNNEL_STORAGE_KEY,
  isFunnelProgress,
  loadFunnelProgress,
  saveFunnelProgress,
  type FunnelProgress,
} from "@/lib/funnelProgress";

const validProgress: FunnelProgress = {
  stream: "Commerce",
  streamResults: [
    { stream: "Commerce", score: 70, emoji: "📊", description: "Accounts, Business, Economics" },
  ],
  selectedDegree: "BBA",
  scores: [{ category: "Programming", score: 50 }],
  selectedCareer: "Product Manager",
};

describe("funnel progress", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("accepts consistent progress", () => {
    expect(isFunnelProgress(validProgress)).toBe(true);
  });

  it("rejects a selected degree without a stream", () => {
    expect(isFunnelProgress({ ...validProgress, stream: null })).toBe(false);
  });

  it("rejects unknown streams and degrees", () => {
    expect(isFunnelProgress({ ...validProgress, stream: "Not a stream" })).toBe(false);
    expect(isFunnelProgress({ ...validProgress, selectedDegree: "Not a degree" })).toBe(false);
  });

  it("rejects malformed scores and stream results", () => {
    expect(isFunnelProgress({ ...validProgress, scores: [{ category: "Programming", score: 140 }] })).toBe(false);
    expect(isFunnelProgress({ ...validProgress, streamResults: [{ stream: "Commerce" }] })).toBe(false);
  });

  it("rejects a selected career without scores", () => {
    expect(isFunnelProgress({ ...validProgress, scores: null })).toBe(false);
  });

  it("round-trips progress through localStorage", () => {
    saveFunnelProgress(validProgress);
    expect(loadFunnelProgress()).toEqual(validProgress);
  });

  it("returns empty progress for corrupted storage", () => {
    window.localStorage.setItem(FUNNEL_STORAGE_KEY, "{not valid json");
    expect(loadFunnelProgress()).toEqual(emptyFunnelProgress());
  });

  it("returns empty progress for an unknown shape", () => {
    window.localStorage.setItem(FUNNEL_STORAGE_KEY, JSON.stringify({ stream: "Commerce" }));
    expect(loadFunnelProgress()).toEqual(emptyFunnelProgress());
  });

  it("clears stored progress", () => {
    saveFunnelProgress(validProgress);
    clearFunnelProgress();
    expect(loadFunnelProgress()).toEqual(emptyFunnelProgress());
  });
});
