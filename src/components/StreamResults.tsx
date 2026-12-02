import { motion } from "framer-motion";
import { Trophy, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type StreamResult } from "./StreamSelector";

interface StreamResultsProps {
  results: StreamResult[];
  onSelectStream: (stream: string) => void;
}

const StreamResults = ({ results, onSelectStream }: StreamResultsProps) => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Trophy className="inline w-8 h-8 text-gold mr-2" />
            Your Class 10 Stream Matches
          </h2>
          <p className="text-deep">
            Based on your answers — explore the stream that fits you best. You can change your mind later.
          </p>
        </motion.div>

        <div className="space-y-4">
          {results.map((r, i) => (
            <motion.button
              type="button"
              key={r.stream}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className={`w-full text-left bg-champagne border-champagne rounded-xl p-5 cursor-pointer transition-all hover:shadow-glow-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                i === 0 ? "border-emerald/30 shadow-glow-emerald" : ""
              }`}
              onClick={() => onSelectStream(r.stream)}
              aria-label={`Explore degrees for ${r.stream}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-3xl" aria-hidden="true">{r.emoji}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      {i === 0 && <Star className="w-4 h-4 text-gold" />}
                      <h3 className="font-semibold text-lg">{r.stream}</h3>
                    </div>
                    <p className="text-xs text-deep mt-1">{r.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold font-mono text-emerald">{r.score}%</div>
                  <div className="text-xs text-deep/70">match</div>
                </div>
              </div>

              <div className="mt-3 h-1.5 rounded-full bg-champagne overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${r.score}%` }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                  className="h-full rounded-full bg-gradient-emerald-to-gold"
                />
              </div>
            </motion.button>
          ))}

          <Button
            variant="ghost"
            className="w-full text-deep mt-2"
            onClick={() => onSelectStream(results[0].stream)}
          >
            Explore degrees for the top match
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <p className="pt-2 text-center text-xs leading-relaxed text-deep">
            These are suggestions, not fixed decisions. Talk to your teachers and parents before choosing subjects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StreamResults;
