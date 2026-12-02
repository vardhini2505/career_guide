import { DEGREE_CATALOG, getDegreesByStream } from "@/data/degrees";

export const FUNNEL_STORAGE_KEY = "careerdna:funnel:v1";

export interface StoredStreamResult {
  stream: string;
  score: number;
  emoji: string;
  description: string;
}

export interface StoredSkillScore {
  category: string;
  score: number;
}

export interface FunnelProgress {
  stream: string | null;
  streamResults: StoredStreamResult[] | null;
  selectedDegree: string | null;
  scores: StoredSkillScore[] | null;
  selectedCareer: string | null;
}

export const emptyFunnelProgress = (): FunnelProgress => ({
  stream: null,
  streamResults: null,
  selectedDegree: null,
  scores: null,
  selectedCareer: null,
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isScore = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;

const isStreamResults = (value: unknown): value is StoredStreamResult[] =>
  Array.isArray(value) &&
  value.every(
    (item) =>
      isRecord(item) &&
      typeof item.stream === "string" &&
      isScore(item.score) &&
      typeof item.emoji === "string" &&
      typeof item.description === "string",
  );

const isSkillScores = (value: unknown): value is StoredSkillScore[] =>
  Array.isArray(value) &&
  value.every((item) => isRecord(item) && typeof item.category === "string" && isScore(item.score));

/**
 * Validates a stored/unknown value before it is trusted as funnel progress.
 * The journey only makes sense when a degree has a stream, and a career has scores.
 */
export const isFunnelProgress = (value: unknown): value is FunnelProgress => {
  if (!isRecord(value)) return false;

  const { stream, streamResults, selectedDegree, scores, selectedCareer } = value;

  const validStream =
    stream === null || (typeof stream === "string" && getDegreesByStream(stream).length > 0);
  if (!validStream) return false;

  if (!(streamResults === null || isStreamResults(streamResults))) return false;

  const validDegree =
    selectedDegree === null ||
    (typeof selectedDegree === "string" && DEGREE_CATALOG.some((degree) => degree.name === selectedDegree));
  if (!validDegree) return false;

  if (!(scores === null || isSkillScores(scores))) return false;

  if (!(selectedCareer === null || typeof selectedCareer === "string")) return false;

  // Consistency rules: no orphan degree or career selections.
  if (selectedDegree !== null && stream === null) return false;
  if (selectedCareer !== null && scores === null) return false;

  return true;
};

export const loadFunnelProgress = (): FunnelProgress => {
  if (typeof window === "undefined") return emptyFunnelProgress();

  try {
    const raw = window.localStorage.getItem(FUNNEL_STORAGE_KEY);
    if (!raw) return emptyFunnelProgress();
    const parsed: unknown = JSON.parse(raw);
    return isFunnelProgress(parsed) ? parsed : emptyFunnelProgress();
  } catch {
    return emptyFunnelProgress();
  }
};

export const saveFunnelProgress = (progress: FunnelProgress): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FUNNEL_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage can be blocked or full; persistence is a convenience, not a requirement.
  }
};

export const clearFunnelProgress = (): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(FUNNEL_STORAGE_KEY);
  } catch {
    // Ignore blocked storage.
  }
};
