import { ArrowRight, BookOpen, Clock3, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { getDegreesByStream } from "@/data/degrees";
import type { StreamResult } from "@/components/StreamSelector";

interface DegreeGuidanceProps {
  stream: string;
  streamResults: StreamResult[] | null;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "text-emerald",
  Medium: "text-gold",
  Hard: "text-deep",
  "Very Hard": "text-deep",
};

const DEMAND_COLORS: Record<string, string> = {
  Low: "text-deep/60",
  Medium: "text-gold",
  High: "text-emerald",
  "Very High": "text-emerald",
};

const DegreeGuidance = ({ stream, streamResults }: DegreeGuidanceProps) => {
  const degrees = getDegreesByStream(stream);

  if (degrees.length === 0) return null;

  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-4xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            <BookOpen className="mr-2 inline h-8 w-8 text-emerald" />
            Degrees to Explore After Class 12
          </h2>
          <p className="text-deep">
            Degrees available after <span className="font-semibold text-emerald">{stream}</span> — open any card to see
            courses, syllabus and career options.
          </p>
          <p className="mt-2 text-xs font-mono text-deep/80">
            Still in Class 10? Use this as a preview of the paths ahead.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {degrees.map((degree, index) => (
            <Link
              key={degree.slug}
              to={`/degrees/${degree.slug}`}
              state={{ stream, streamResults }}
              aria-label={`View degree details for ${degree.name}`}
              className="bg-champagne border-champagne group flex min-h-56 flex-col rounded-lg p-5 transition-colors hover:border-emerald/40 hover:bg-emerald/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="text-3xl leading-none">{degree.emoji}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold leading-snug">{degree.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    <span className="inline-flex items-center gap-1 text-deep">
                      <Clock3 className="h-3 w-3" /> {degree.duration}
                    </span>
                    <span className={DIFFICULTY_COLORS[degree.difficulty]}>{degree.difficulty}</span>
                    <span className={`inline-flex items-center gap-1 ${DEMAND_COLORS[degree.demand]}`}>
                      <TrendingUp className="h-3 w-3" /> {degree.demand} demand
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                <div className="min-w-0">
                  <p className="text-xs text-deep">Indicative salary range</p>
                  <p className="mt-1 font-mono font-semibold text-emerald">{degree.avgSalary}</p>
                  <p className="mt-2 line-clamp-1 text-xs text-deep">{degree.careers.join(" · ")}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-emerald">
                  Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DegreeGuidance;