import { motion } from "framer-motion";
import { BookOpen, Code, Briefcase, Rocket, CheckCircle, GraduationCap } from "lucide-react";
import { getRoadmap } from "@/data/roadmaps";

const STEP_ICONS = [BookOpen, Code, Briefcase, Rocket];

interface LearningRoadmapProps {
  career: string;
}

const LearningRoadmap = ({ career }: LearningRoadmapProps) => {
  const roadmap = getRoadmap(career);

  return (
    <section id="roadmap" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Rocket className="inline w-8 h-8 text-emerald mr-2" />
            Class 10 → Career Roadmap
          </h2>
          <p className="text-muted-foreground">
            Your step-by-step path to becoming a <span className="text-emerald font-semibold">{career}</span>
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">{roadmap.summary}</p>
        </motion.div>

        {/* Start now, while still in school */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 rounded-xl border border-emerald/30 bg-emerald/5 p-6"
        >
          <div className="mb-3 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-emerald" />
            <h3 className="font-semibold">Start now — Classes 10–12</h3>
          </div>
          <ul className="space-y-2">
            {roadmap.schoolPrep.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {roadmap.steps.map((step, i) => {
              const Icon = STEP_ICONS[i] ?? BookOpen;
              return (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.15 }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-3 w-5 h-5 rounded-full bg-emerald flex items-center justify-center shadow-glow-emerald">
                    <div className="w-2 h-2 rounded-full bg-ivory" />
                  </div>

                  <div className="bg-champagne border-champagne rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-emerald"><Icon className="w-5 h-5" /></span>
                      <div>
                        <span className="font-mono text-xs text-emerald">{step.year}</span>
                        <h3 className="font-semibold text-lg">{step.title}</h3>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
          This roadmap is a planning guide for school students. Course names, entrance requirements and career paths
          vary by institution and can change — confirm important decisions with your teachers, parents and official sources.
        </p>
      </div>
    </section>
  );
};

export default LearningRoadmap;
