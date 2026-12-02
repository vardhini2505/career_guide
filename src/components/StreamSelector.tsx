import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, ChevronRight, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const questions = [
  {
    id: 1,
    question: "How much do you enjoy solving Maths problems?",
    category: "Logical / Mathematical",
    options: [
      { text: "I avoid Maths as much as possible", scores: { mpc: 10, bipc: 30, commerce: 40, arts: 50 } },
      { text: "I can manage basic Maths", scores: { mpc: 30, bipc: 40, commerce: 60, arts: 40 } },
      { text: "I enjoy it and I'm decent", scores: { mpc: 70, bipc: 40, commerce: 70, arts: 30 } },
      { text: "I love it — Maths is my strength", scores: { mpc: 95, bipc: 35, commerce: 60, arts: 20 } },
    ],
  },
  {
    id: 2,
    question: "How interested are you in Biology and the human body?",
    category: "Science / Biology",
    options: [
      { text: "Not interested at all", scores: { mpc: 50, bipc: 10, commerce: 50, arts: 50 } },
      { text: "Slightly curious", scores: { mpc: 40, bipc: 40, commerce: 40, arts: 40 } },
      { text: "I find it fascinating", scores: { mpc: 30, bipc: 80, commerce: 30, arts: 30 } },
      { text: "I want to be a doctor / biologist", scores: { mpc: 20, bipc: 95, commerce: 15, arts: 15 } },
    ],
  },
  {
    id: 3,
    question: "How do you feel about business, money, and markets?",
    category: "Business / Commerce",
    options: [
      { text: "I don't care about business", scores: { mpc: 40, bipc: 40, commerce: 10, arts: 50 } },
      { text: "I understand basic economics", scores: { mpc: 35, bipc: 35, commerce: 50, arts: 35 } },
      { text: "I enjoy discussing markets & startups", scores: { mpc: 30, bipc: 25, commerce: 80, arts: 30 } },
      { text: "I dream of running a business", scores: { mpc: 25, bipc: 20, commerce: 95, arts: 25 } },
    ],
  },
  {
    id: 4,
    question: "How creative are you? (writing, art, music, design)",
    category: "Creativity / Arts",
    options: [
      { text: "Not very creative", scores: { mpc: 50, bipc: 50, commerce: 50, arts: 15 } },
      { text: "Sometimes I enjoy creative things", scores: { mpc: 40, bipc: 40, commerce: 40, arts: 45 } },
      { text: "I regularly draw, write, or create", scores: { mpc: 30, bipc: 30, commerce: 30, arts: 80 } },
      { text: "Creativity is my identity", scores: { mpc: 20, bipc: 20, commerce: 30, arts: 95 } },
    ],
  },
  {
    id: 5,
    question: "How do you approach problem solving?",
    category: "Analytical Thinking",
    options: [
      { text: "I prefer following instructions", scores: { mpc: 25, bipc: 35, commerce: 40, arts: 50 } },
      { text: "I can solve simple problems", scores: { mpc: 45, bipc: 45, commerce: 50, arts: 40 } },
      { text: "I enjoy figuring things out logically", scores: { mpc: 80, bipc: 50, commerce: 60, arts: 35 } },
      { text: "I love puzzles, coding, and experiments", scores: { mpc: 95, bipc: 55, commerce: 45, arts: 30 } },
    ],
  },
  {
    id: 6,
    question: "What kind of career excites you most?",
    category: "Career Interest",
    options: [
      { text: "Engineer / Scientist / Tech", scores: { mpc: 90, bipc: 30, commerce: 25, arts: 20 } },
      { text: "Doctor / Pharmacist / Researcher", scores: { mpc: 25, bipc: 90, commerce: 20, arts: 20 } },
      { text: "CA / MBA / Entrepreneur", scores: { mpc: 25, bipc: 20, commerce: 90, arts: 25 } },
      { text: "Designer / Writer / Journalist / Lawyer", scores: { mpc: 20, bipc: 20, commerce: 30, arts: 90 } },
    ],
  },
  {
    id: 7,
    question: "How comfortable are you with Physics concepts?",
    category: "Physics Aptitude",
    options: [
      { text: "Physics confuses me", scores: { mpc: 10, bipc: 40, commerce: 45, arts: 50 } },
      { text: "I can handle basics", scores: { mpc: 40, bipc: 45, commerce: 40, arts: 35 } },
      { text: "I understand and enjoy most topics", scores: { mpc: 75, bipc: 35, commerce: 30, arts: 25 } },
      { text: "Physics is one of my best subjects", scores: { mpc: 95, bipc: 30, commerce: 20, arts: 15 } },
    ],
  },
  {
    id: 8,
    question: "How would you describe your communication skills?",
    category: "Communication",
    options: [
      { text: "I'm shy and prefer working alone", scores: { mpc: 50, bipc: 40, commerce: 30, arts: 30 } },
      { text: "I can communicate when needed", scores: { mpc: 45, bipc: 45, commerce: 45, arts: 45 } },
      { text: "I'm good at explaining and presenting", scores: { mpc: 35, bipc: 45, commerce: 70, arts: 70 } },
      { text: "I love debating, speaking, and writing", scores: { mpc: 25, bipc: 35, commerce: 75, arts: 90 } },
    ],
  },
];

export interface StreamResult {
  stream: string;
  score: number;
  emoji: string;
  description: string;
}

interface StreamSelectorProps {
  onComplete: (results: StreamResult[]) => void;
}

const STREAM_INFO: Record<string, { emoji: string; description: string }> = {
  mpc: { emoji: "🔬", description: "Maths, Physics, Chemistry — Engineering, Tech, Research" },
  bipc: { emoji: "🧬", description: "Biology, Physics, Chemistry — Medicine, Pharmacy, Biotech" },
  commerce: { emoji: "📊", description: "Accounts, Business, Economics — CA, MBA, Finance" },
  arts: { emoji: "🎨", description: "Humanities, Languages, Arts — Law, Design, Media" },
};

const STREAM_NAMES: Record<string, string> = {
  mpc: "MPC (Science - Maths)",
  bipc: "BiPC (Science - Biology)",
  commerce: "Commerce",
  arts: "Arts / Humanities",
};

const StreamSelector = ({ onComplete }: StreamSelectorProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const progress = (currentQ / questions.length) * 100;
  const q = questions[currentQ];

  const handleNext = () => {
    if (selectedOption === null) return;
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQ + 1 >= questions.length) {
      // Calculate stream scores
      const totals = { mpc: 0, bipc: 0, commerce: 0, arts: 0 };
      newAnswers.forEach((optIdx, qIdx) => {
        const scores = questions[qIdx].options[optIdx].scores;
        totals.mpc += scores.mpc;
        totals.bipc += scores.bipc;
        totals.commerce += scores.commerce;
        totals.arts += scores.arts;
      });

      const max = questions.length * 95;
      const results: StreamResult[] = Object.entries(totals)
        .map(([key, val]) => ({
          stream: STREAM_NAMES[key],
          score: Math.round((val / max) * 100),
          emoji: STREAM_INFO[key].emoji,
          description: STREAM_INFO[key].description,
        }))
        .sort((a, b) => b.score - a.score);

      onComplete(results);
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleReset = () => {
    setCurrentQ(0);
    setAnswers([]);
    setSelectedOption(null);
  };

  return (
    <section id="stream-test" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <GraduationCap className="inline w-8 h-8 text-emerald mr-2" />
            Class 10 Stream Finder
          </h2>
          <p className="text-deep">
            A short aptitude quiz for Class 10 students — find the stream that fits you: MPC, BiPC, Commerce or Arts.
          </p>
          <p className="mt-2 text-xs font-mono text-deep/80">
            There are no right or wrong answers. Pick what sounds most like you.
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-deep mb-2 font-mono">
            <span>Question {currentQ + 1} / {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-emerald" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="bg-champagne border-champagne rounded-xl p-8"
          >
            <p className="text-xs font-mono text-emerald mb-4">{q.category.toUpperCase()}</p>
            <h3 className="text-xl font-semibold mb-6">{q.question}</h3>

            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedOption(i)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                    selectedOption === i
                      ? "border-emerald bg-emerald/10 shadow-glow-emerald"
                      : "border-champagne hover:border-emerald/40 bg-champagne/30"
                  }`}
                >
                  <span className="font-mono text-xs text-deep/70 mr-3">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt.text}
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="ghost" size="sm" onClick={handleReset} className="text-deep">
                <RotateCcw className="w-4 h-4 mr-1" /> Reset
              </Button>
              <Button
                onClick={handleNext}
                disabled={selectedOption === null}
                className="bg-gradient-emerald-to-gold text-ivory font-semibold"
              >
                {currentQ + 1 >= questions.length ? "See My Stream Matches" : "Next"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default StreamSelector;
