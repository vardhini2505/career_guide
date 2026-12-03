import { motion } from "framer-motion";
import { Sparkles, ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onStartAssessment: () => void;
}

const HeroSection = ({ onStartAssessment }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-emerald/5 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-gold mb-8"
        >
          <Sparkles className="w-4 h-4 text-emerald" />
          <span className="text-sm font-mono text-emerald">A career guide for Class 10 students</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <span className="text-deep">Your Future,</span>
          <br />
          <span className="text-gradient-primary">Explore Your Future</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-deep max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          A step-by-step guide that starts in Class 10. Take a short aptitude test, choose your stream,
          explore degrees and see the skills and careers ahead — one step at a time.
        </motion.p>

        {/* Journey flow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex items-center justify-center gap-2 text-xs font-mono text-deep mb-10 flex-wrap"
        >
          {["Class 10", "→", "Stream", "→", "Degree", "→", "Skills", "→", "Career"].map((item, i) => (
            <span key={i} className={item === "→" ? "text-emerald" : "px-2 py-1 rounded glass"}>
              {item}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <Button
            onClick={onStartAssessment}
            size="lg"
            className="bg-gradient-primary text-ivory font-semibold text-lg px-8 py-6 shadow-glow-emerald hover:opacity-90 transition-opacity"
          >
            <GraduationCap className="w-5 h-5 mr-2" />
            Start with your Class 10 stream test
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-xs font-mono text-deep/60">About 3 minutes · No sign-up needed</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-2 gap-6 max-w-xl mx-auto sm:grid-cols-4"
        >
          {[
            { value: "4", label: "Streams" },
            { value: "24", label: "Degrees" },
            { value: "17", label: "Career Paths" },
            { value: "5", label: "Tools" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-emerald font-mono">{stat.value}</div>
              <div className="text-xs text-deep/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald/50 to-transparent" />
    </section>
  );
};

export default HeroSection;
