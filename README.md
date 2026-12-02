# CareerDNA

## Project scope

CareerDNA is a **school-level career guidance project for Class 10 students**. The journey always starts with a Class 10 stream quiz, then moves through degree exploration, a skills & interests check, and a Class 10 → career roadmap. The AI practice tools (interview feedback, profile check, skill-gap tips) are optional extras. Stream matches, salaries and market trends are indicative guidance, not guarantees.

## Features

### Core Journey (Class 10 → Career)

1. **Class 10 Stream Finder** — 8-question aptitude quiz that recommends one of 4 streams: MPC (Maths), BiPC (Biology), Commerce, or Arts/Humanities.
2. **Degree Guidance** — Browse 24 degrees across all streams, with courses, syllabus, entry requirements, and indicative salaries.
3. **Skills & Interests Check** — Self-assessment across 6 skill categories (Programming, Problem Solving, Communication, Creativity, Data Analysis, Design).
4. **Career Paths** — Stream-aware recommendations from 17 career tracks spanning all Class 12 streams.
5. **Class 10 → Career Roadmap** — School prep (Classes 10–12) plus a 4-year college plan for every career.
6. **Start Over** — Reset your journey progress at any time.

### Optional AI Tools

7. **Practice Interview** — Mock interviews with AI feedback for any career (Supabase edge function).
8. **Profile Doctor** — Paste or upload your achievements (.txt/.md) for AI analysis of strengths and gaps.
9. **Skill Gap Explorer** — Rate your skills vs industry requirements and get AI tips to close gaps.
10. **Career & Skill Trends** — Indicative 2026 snapshot of skill demand and top cities.
11. **Future Path Simulator** — Game-like career decision simulation (not a prediction).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router
- **UI**: shadcn/ui components, Lucide icons, Sonner toasts
- **Backend**: Supabase Edge Functions (Deno) with AI Gateway
- **State**: localStorage persistence (`careerdna:funnel:v1`), React state

## Backend (Supabase Edge Functions)

Three edge functions require `LOVABLE_API_KEY` configured in your Supabase project:

| Function | Path | Purpose |
|----------|------|---------|
| mock-interview | `supabase/functions/mock-interview/index.ts` | AI mock interview questions & feedback |
| resume-analyze | `supabase/functions/resume-analyze/index.ts` | Resume/profile analysis |
| skill-gap-tips | `supabase/functions/skill-gap-tips/index.ts` | AI tips to close skill gaps |

All functions have `verify_jwt = false` and accept all 17 career tracks.

## Configuration

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="your-publishable-key"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
```

## Development

```sh
npm install
npm run dev        # Start dev server on port 8080
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm run lint       # ESLint
npm run test       # Vitest test suite
```

## Deployment

The project is configured for Vercel (`vercel.json`). For other platforms, ensure:

1. Environment variables are set (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`)
2. Supabase Edge Functions are deployed with `LOVABLE_API_KEY`
3. `.env` is not committed (it's in `.gitignore`)

## Architecture Decisions

- Degree details live in one typed catalogue (`src/data/degrees.ts`) resolved by stable URL slug.
- The guidance journey always starts at Class 10: stream test → degree options → skills & interests check → career roadmap.
- Market figures and salaries are labelled indicative, not guarantees.
- Career matching is stream-aware — Commerce and Arts students see relevant careers, not just tech roles.
# career_guide
# career_guide
