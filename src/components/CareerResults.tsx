import { motion } from "framer-motion";
import { Trophy, TrendingUp, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SkillRadar from "./SkillRadar";
import { computeCareerMatches, type SkillScore } from "@/lib/careers";
import { DEGREE_CATALOG } from "@/data/degrees";

interface CareerResultsProps {
  scores: SkillScore[];
  onSelectCareer: (career: string) => void;
  degreeName?: string | null;
}

const CareerResults = ({ scores, onSelectCareer, degreeName }: CareerResultsProps) => {
  const degree = degreeName ? DEGREE_CATALOG.find((item) => item.name === degreeName) : undefined;
  const careers = computeCareerMatches(scores, 5, degree?.stream);

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Trophy className="inline w-8 h-8 text-gold mr-2" />
            Career Paths to Explore
          </h2>
          <p className="text-muted-foreground">
            Suggested paths based on your interests — for planning ahead, not a final decision.
          </p>
        </motion.div>

        {degree && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-10 max-w-2xl rounded-xl border border-champagne bg-champagne/20 p-5 text-center"
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              These suggestions are aligned with the{" "}
              <span className="font-semibold text-deep">{degree.stream}</span> stream.{" "}
              <span className="font-semibold text-deep">{degree.name}</span> also opens paths such as{" "}
              <span className="text-emerald">{degree.careers.join(" · ")}</span>.
            </p>
            <Link
              to={`/degrees/${degree.slug}`}
              className="mt-2 inline-block text-xs font-medium text-emerald hover:underline"
            >
              See the full degree page
            </Link>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-champagne rounded-xl p-8"
          >
            <SkillRadar scores={scores} />
          </motion.div>

          {/* Career cards */}
          <div className="space-y-4">
            {careers.map((career, i) => (
              <motion.button
                type="button"
                key={career.name}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`w-full text-left bg-champagne border-champagne rounded-xl p-5 cursor-pointer transition-all hover:shadow-glow-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  i === 0 ? "border-emerald shadow-glow-emerald" : ""
                }`}
                onClick={() => onSelectCareer(career.name)}
                aria-label={`View the learning roadmap for ${career.name}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl" aria-hidden="true">{career.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        {i === 0 && <Star className="w-4 h-4 text-gold" />}
                        <h3 className="font-semibold text-lg">{career.name}</h3>
                      </div>
                      <div className="flex gap-4 text-xs text-muted-foreground mt-1 font-mono">
                        <span>{career.salary}</span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-emerald" />
                          {career.demand}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold font-mono text-emerald bg-emerald/10">{career.confidence}%</div>
                    <div className="text-xs text-muted-foreground">match</div>
                  </div>
                </div>

                {/* Confidence bar */}
                <div className="mt-3 h-1.5 rounded-full bg-champagne overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${career.confidence}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-emerald-to-gold"
                  />
                </div>
              </motion.button>
            ))}

            {careers.length > 0 && (
              <Button
                variant="ghost"
                className="w-full text-muted-foreground mt-2"
                onClick={() => onSelectCareer(careers[0].name)}
              >
                See the roadmap for the top match
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}

            <p className="pt-2 text-center text-xs leading-relaxed text-muted-foreground">
              You can explore any path, whatever your current skill level. These matches are a starting point for
              conversation with teachers and parents.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerResults;
