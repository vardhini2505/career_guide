export type SkillCategory =
  | "Programming"
  | "Problem Solving"
  | "Communication"
  | "Creativity"
  | "Data Analysis"
  | "Design"
  | "Biology"
  | "Chemistry"
  | "Empathy"
  | "Business Sense"
  | "Leadership";

export type StreamName =
  | "MPC (Science - Maths)"
  | "BiPC (Science - Biology)"
  | "Commerce"
  | "Arts / Humanities";

export interface SkillScore {
  category: string;
  score: number;
}

export interface CareerMatch {
  name: string;
  confidence: number;
  icon: string;
  salary: string;
  demand: "Low" | "Medium" | "High" | "Very High";
}

export interface CareerTrack extends Omit<CareerMatch, "confidence"> {
  weights: Partial<Record<SkillCategory, number>>;
  /** Class 12 streams this career commonly follows. */
  streams: StreamName[];
}

/**
 * One source of truth for the careers the assessment can recommend.
 * Weights must add up to 1 so the confidence score stays within 0-100.
 * `streams` keeps suggestions relevant to the student's chosen Class 12 stream.
 */
export const CAREER_TRACKS: CareerTrack[] = [
  {
    name: "AI / ML Engineer",
    icon: "🤖",
    salary: "₹12-30 LPA",
    demand: "Very High",
    weights: { Programming: 0.35, "Problem Solving": 0.3, "Data Analysis": 0.35 },
    streams: ["MPC (Science - Maths)"],
  },
  {
    name: "Data Scientist",
    icon: "📊",
    salary: "₹10-25 LPA",
    demand: "High",
    weights: { "Data Analysis": 0.4, "Problem Solving": 0.3, Programming: 0.3 },
    streams: ["MPC (Science - Maths)", "Commerce"],
  },
  {
    name: "Full-Stack Developer",
    icon: "💻",
    salary: "₹8-22 LPA",
    demand: "High",
    weights: { Programming: 0.4, "Problem Solving": 0.3, Creativity: 0.15, Design: 0.15 },
    streams: ["MPC (Science - Maths)", "Commerce"],
  },
  {
    name: "UX/UI Designer",
    icon: "🎨",
    salary: "₹6-18 LPA",
    demand: "Medium",
    weights: { Design: 0.4, Creativity: 0.35, Communication: 0.25 },
    streams: ["Arts / Humanities", "MPC (Science - Maths)", "Commerce"],
  },
  {
    name: "Product Manager",
    icon: "📋",
    salary: "₹15-35 LPA",
    demand: "High",
    weights: { Communication: 0.35, "Problem Solving": 0.25, Creativity: 0.2, "Data Analysis": 0.2 },
    streams: ["Commerce", "MPC (Science - Maths)"],
  },
  {
    name: "Cybersecurity Analyst",
    icon: "🔒",
    salary: "₹8-20 LPA",
    demand: "Very High",
    weights: { Programming: 0.3, "Problem Solving": 0.4, "Data Analysis": 0.3 },
    streams: ["MPC (Science - Maths)"],
  },
  {
    name: "Cloud Engineer",
    icon: "☁️",
    salary: "₹10-28 LPA",
    demand: "Very High",
    weights: { Programming: 0.35, "Problem Solving": 0.35, "Data Analysis": 0.3 },
    streams: ["MPC (Science - Maths)"],
  },
  {
    name: "Doctor (MBBS)",
    icon: "🩺",
    salary: "₹8-25 LPA",
    demand: "Very High",
    weights: { "Problem Solving": 0.25, Communication: 0.2, "Data Analysis": 0.15, Creativity: 0.1, Biology: 0.15, Chemistry: 0.1, Empathy: 0.05 },
    streams: ["BiPC (Science - Biology)"],
  },
  {
    name: "Pharmacist / Biotech Researcher",
    icon: "💊",
    salary: "₹4-12 LPA",
    demand: "High",
    weights: { "Problem Solving": 0.25, "Data Analysis": 0.2, Communication: 0.2, Biology: 0.2, Chemistry: 0.15 },
    streams: ["BiPC (Science - Biology)"],
  },
  {
    name: "Biomedical Engineer",
    icon: "🧫",
    salary: "₹5-15 LPA",
    demand: "High",
    weights: { "Problem Solving": 0.3, Programming: 0.2, "Data Analysis": 0.15, Design: 0.1, Biology: 0.15, Chemistry: 0.1 },
    streams: ["MPC (Science - Maths)", "BiPC (Science - Biology)"],
  },
  {
    name: "Chartered Accountant",
    icon: "🧾",
    salary: "₹7-25 LPA",
    demand: "Very High",
    weights: { "Data Analysis": 0.3, "Problem Solving": 0.2, Communication: 0.2, "Business Sense": 0.2, Creativity: 0.1 },
    streams: ["Commerce"],
  },
  {
    name: "Financial Analyst",
    icon: "📈",
    salary: "₹6-20 LPA",
    demand: "High",
    weights: { "Data Analysis": 0.35, "Problem Solving": 0.2, Communication: 0.15, "Business Sense": 0.2, Creativity: 0.1 },
    streams: ["Commerce"],
  },
  {
    name: "Business Manager / Entrepreneur",
    icon: "🚀",
    salary: "₹6-30 LPA",
    demand: "High",
    weights: { Communication: 0.2, Creativity: 0.2, "Problem Solving": 0.15, "Data Analysis": 0.15, "Business Sense": 0.2, Leadership: 0.1 },
    streams: ["Commerce"],
  },
  {
    name: "Lawyer",
    icon: "⚖️",
    salary: "₹5-25 LPA",
    demand: "High",
    weights: { Communication: 0.35, "Problem Solving": 0.25, Creativity: 0.1, "Data Analysis": 0.1, "Business Sense": 0.1, Leadership: 0.1 },
    streams: ["Arts / Humanities"],
  },
  {
    name: "Journalist / Content Creator",
    icon: "📰",
    salary: "₹3-15 LPA",
    demand: "Medium",
    weights: { Communication: 0.35, Creativity: 0.3, "Problem Solving": 0.1, "Data Analysis": 0.1, "Business Sense": 0.05, Leadership: 0.1 },
    streams: ["Arts / Humanities"],
  },
  {
    name: "Psychologist / Counsellor",
    icon: "🧠",
    salary: "₹3-15 LPA",
    demand: "High",
    weights: { Communication: 0.3, "Problem Solving": 0.2, Creativity: 0.15, "Data Analysis": 0.1, Empathy: 0.2, Leadership: 0.05 },
    streams: ["Arts / Humanities", "BiPC (Science - Biology)"],
  },
  {
    name: "Civil Services (IAS/IPS)",
    icon: "🏛️",
    salary: "₹8-20 LPA",
    demand: "High",
    weights: { Communication: 0.25, "Problem Solving": 0.2, "Data Analysis": 0.15, Creativity: 0.1, "Business Sense": 0.1, Leadership: 0.2 },
    streams: ["Arts / Humanities", "Commerce"],
  },
];

export const CAREER_NAMES = CAREER_TRACKS.map((track) => track.name);

export const STREAM_NAMES: StreamName[] = [
  "MPC (Science - Maths)",
  "BiPC (Science - Biology)",
  "Commerce",
  "Arts / Humanities",
];

const DEFAULT_SCORE = 50;

const scoreMapFrom = (scores: SkillScore[]): Record<string, number> =>
  scores.reduce<Record<string, number>>((map, score) => {
    map[score.category] = score.score;
    return map;
  }, {});

/**
 * Ranks careers by the student's skill profile. When a stream is supplied,
 * only careers that commonly follow that stream are considered so a Commerce
 * or Arts student is not pushed towards engineering-only roles.
 */
export const computeCareerMatches = (
  scores: SkillScore[],
  limit = 5,
  stream?: string | null,
): CareerMatch[] => {
  const scoreMap = scoreMapFrom(scores);
  const filtered = stream
    ? CAREER_TRACKS.filter((track) => track.streams.includes(stream as StreamName))
    : CAREER_TRACKS;
  const pool = filtered.length > 0 ? filtered : CAREER_TRACKS;

  return pool
    .map((track) => {
      const confidence = Object.entries(track.weights).reduce((total, [category, weight]) => {
        const value = scoreMap[category] ?? DEFAULT_SCORE;
        return total + value * (weight ?? 0);
      }, 0);

      return {
        name: track.name,
        icon: track.icon,
        salary: track.salary,
        demand: track.demand,
        confidence: Math.max(0, Math.min(100, Math.round(confidence))),
      };
    })
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
};
