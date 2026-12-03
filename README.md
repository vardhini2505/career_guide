# CareerDNA

## Project scope

CareerDNA is a **school-level career guidance project for Class 10 students**. The journey always starts with a Class 10 stream quiz, then moves through degree exploration, a skills & interests check, and a Class 10 → career roadmap. Offline interview practice, profile checklists, and skill-gap ideas are optional extras. Stream matches, salaries and market trends are indicative guidance, not guarantees.

## Features

### Core Journey (Class 10 → Career)

1. **Class 10 Stream Finder** — 8-question aptitude quiz that recommends one of 4 streams: MPC (Maths), BiPC (Biology), Commerce, or Arts/Humanities.
2. **Degree Guidance** — Browse 24 degrees across all streams, with courses, syllabus, entry requirements, and indicative salaries.
3. **Skills & Interests Check** — Self-assessment across 6 skill categories (Programming, Problem Solving, Communication, Creativity, Data Analysis, Design).
4. **Career Paths** — Stream-aware recommendations from 17 career tracks spanning all Class 12 streams.
5. **Class 10 → Career Roadmap** — School prep (Classes 10–12) plus a 4-year college plan for every career.
6. **Start Over** — Reset your journey progress at any time.

### Optional Offline Guidance Tools

7. **Practice Interview** — Practise role-based questions with an offline answer checklist.
8. **Profile Guide** — Paste or upload your achievements (.txt/.md) for a local keyword checklist.
9. **Skill Gap Explorer** — Compare your self-ratings with indicative targets and get offline project ideas.
10. **Career & Skill Trends** — Indicative 2026 snapshot of skill demand and top cities.
11. **Future Path Simulator** — Game-like career decision simulation (not a prediction).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router
- **UI**: shadcn/ui components, Lucide icons, Sonner toasts
- **Guidance data**: Static, bundled career profiles and school-level project ideas; no backend or API key required
- **State**: localStorage persistence (`careerdna:funnel:v1`), React state

## Configuration

The app's career guidance tools run locally in the browser. No Supabase project, API key, or environment variable is required.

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

The project is configured for Vercel (`vercel.json`); no environment variables are required.

1. The Git-connected project builds with `npm ci` and serves `dist`
2. No API credentials are sent to the browser or required at build time

## Architecture Decisions

- Degree details live in one typed catalogue (`src/data/degrees.ts`) resolved by stable URL slug.
- The guidance journey always starts at Class 10: stream test → degree options → skills & interests check → career roadmap.
- Market figures and salaries are labelled indicative, not guarantees.
- Career matching is stream-aware — Commerce and Arts students see relevant careers, not just tech roles.
# career_guide
# career_guide
