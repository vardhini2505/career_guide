import { ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, GraduationCap, IndianRupee, TrendingUp } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { getDegreeBySlug, isDegreeRouteState, type Degree } from "@/data/degrees";

const DEMAND_COLORS: Record<string, string> = {
  Low: "text-deep/60",
  Medium: "text-gold",
  High: "text-emerald",
  "Very High": "text-deep",
};

const DetailHeader = ({ degree, stream }: { degree: Degree; stream: string }) => (
  <div className="mb-10">
    <p className="mb-4 flex items-center gap-2 text-sm text-deep/60">
      <GraduationCap className="h-4 w-4 text-emerald" />
      {stream}
    </p>
    <div className="flex items-start gap-4">
      <span aria-hidden="true" className="text-4xl leading-none">{degree.emoji}</span>
      <div>
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">{degree.name}</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-deep">{degree.marketNote}</p>
      </div>
    </div>
  </div>
);

const DegreeDetail = () => {
  const { degreeSlug = "" } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const degree = getDegreeBySlug(degreeSlug);
  const routeState = isDegreeRouteState(location.state) ? location.state : null;
  const stream =
    degree && routeState?.stream === degree.stream ? routeState.stream : degree?.stream;

  if (!degree || !stream) {
    return (
      <div className="min-h-screen bg-ivory">
        <Navbar />
        <main className="container mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 pt-16 text-center">
          <BookOpen className="mb-4 h-10 w-10 text-deep/60" />
          <h1 className="text-2xl font-bold text-deep">Degree not found</h1>
          <p className="mt-2 text-deep/60">This degree page is unavailable.</p>
          <Button asChild className="mt-6">
            <Link to="/">Back to Career Guidance</Link>
          </Button>
        </main>
      </div>
    );
  }

  const returnState = {
    stream,
    streamResults: routeState?.stream === stream ? routeState.streamResults : null,
  };

  const startCareerExploration = () => {
    navigate("/", { state: { ...returnState, selectedDegree: degree.name } });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="container mx-auto max-w-5xl px-6 pb-20 pt-24">
        <Button asChild variant="ghost" className="mb-8 -ml-3 text-deep hover:text-emerald">
          <Link to="/" state={returnState}>
            <ArrowLeft className="h-4 w-4" /> Back to {stream} degree options
          </Link>
        </Button>

        <p className="mb-8 rounded-lg border border-emerald/20 bg-emerald/5 px-4 py-3 text-xs leading-relaxed text-deep">
          You're exploring this as a Class 10 student — use it to understand the path ahead. You don't need to decide now,
          and entry requirements can change, so confirm important details with your school and official sources.
        </p>

        <DetailHeader degree={degree} stream={stream} />

        <section aria-label="Degree overview" className="mb-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-lg border border-champagne bg-champagne p-4">
            <p className="text-xs text-deep/60">Duration</p>
            <p className="mt-2 font-semibold">{degree.duration}</p>
          </div>
          <div className="rounded-lg border border-champagne bg-champagne p-4">
            <p className="text-xs text-deep/60">Study intensity</p>
            <p className="mt-2 font-semibold">{degree.difficulty}</p>
          </div>
          <div className="rounded-lg border border-champagne bg-champagne p-4">
            <p className="flex items-center gap-1 text-xs text-deep/60"><TrendingUp className="h-3 w-3" /> Hiring demand</p>
            <p className={`mt-2 font-semibold ${DEMAND_COLORS[degree.demand]}`}>{degree.demand}</p>
          </div>
          <div className="rounded-lg border border-champagne bg-champagne p-4">
            <p className="flex items-center gap-1 text-xs text-deep/60"><IndianRupee className="h-3 w-3" /> Indicative salary</p>
            <p className="mt-2 font-mono font-semibold text-emerald">{degree.avgSalary}</p>
          </div>
        </section>

        <section className="mb-14">
          <div className="mb-5 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald" />
            <h2 className="text-2xl font-bold">Core courses</h2>
          </div>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {degree.courses.map((course) => (
              <li key={course} className="flex items-start gap-3 border-b border-champagne/70 py-3 text-sm">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <div className="mb-5 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-emerald" />
            <h2 className="text-2xl font-bold">Syllabus at a glance</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {degree.syllabus.map((stage) => (
              <article key={stage.stage} className="rounded-lg border border-champagne bg-champagne p-5">
                <h3 className="font-semibold text-emerald">{stage.stage}</h3>
                <ul className="mt-3 space-y-2">
                  {stage.topics.map((topic) => (
                    <li key={topic} className="text-sm leading-relaxed text-deep/60">{topic}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-deep/60">
            Syllabi are representative outlines. Subjects, semester order and professional requirements vary by university and may change.
          </p>
        </section>

        <section className="mb-14">
          <div className="mb-5 flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-emerald" />
            <h2 className="text-2xl font-bold">Career and job market</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-deep/60">Roles to explore</h3>
              <ul className="space-y-2">
                {degree.careers.map((career) => <li key={career} className="text-sm">{career}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold text-deep/60">Hiring areas</h3>
              <ul className="space-y-2">
                {degree.hiringAreas.map((area) => <li key={area} className="text-sm leading-relaxed">{area}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-6 border-l-2 border-emerald/50 pl-4">
            <p className="text-sm font-semibold">Entry pathway</p>
            <p className="mt-2 text-sm leading-relaxed text-deep/60">{degree.entry}</p>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-deep/60">
            Market demand and salary ranges are indicative guidance, not live listings or guaranteed outcomes. Actual pay and hiring vary with location, institution, experience and skills.
          </p>
        </section>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-champagne pt-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">See where {degree.name} can lead</h2>
            <p className="mt-1 text-sm text-deep/60">
              Continue with a short skills & interests check to see career paths to explore.
            </p>
          </div>
          <Button onClick={startCareerExploration} className="bg-gradient-emerald-to-gold font-semibold text-ivory">
            Check my skills & career fit <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default DegreeDetail;
