import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { SkillScore } from "@/lib/careers";

export type { SkillScore };

interface SkillAssessmentProps {
  onComplete: (scores: SkillScore[]) => void;
  stream?: string | null;
}

const MPC_QUESTIONS = [
  {
    id: 1,
    question: "How comfortable are you with programming and coding?",
    category: "Programming",
    options: [
      { text: "Never tried it", score: 20 },
      { text: "Basic understanding", score: 45 },
      { text: "Can build small projects", score: 70 },
      { text: "Build complex systems", score: 95 },
    ],
  },
  {
    id: 2,
    question: "How do you approach problem-solving?",
    category: "Problem Solving",
    options: [
      { text: "I struggle with complex problems", score: 25 },
      { text: "I can solve simple ones", score: 50 },
      { text: "I enjoy logical challenges", score: 75 },
      { text: "I thrive on hard problems", score: 95 },
    ],
  },
  {
    id: 3,
    question: "How comfortable are you with mathematics and data analysis?",
    category: "Data Analysis",
    options: [
      { text: "I avoid maths", score: 15 },
      { text: "Basic calculations", score: 40 },
      { text: "Statistics and spreadsheets", score: 70 },
      { text: "Advanced maths and modeling", score: 95 },
    ],
  },
  {
    id: 4,
    question: "Rate your communication skills",
    category: "Communication",
    options: [
      { text: "I prefer working alone", score: 30 },
      { text: "Okay in small groups", score: 50 },
      { text: "Good at presenting ideas", score: 75 },
      { text: "Excellent leader & speaker", score: 92 },
    ],
  },
  {
    id: 5,
    question: "How interested are you in design and user experience?",
    category: "Design",
    options: [
      { text: "Not interested", score: 15 },
      { text: "Somewhat interested", score: 45 },
      { text: "I enjoy designing interfaces", score: 75 },
      { text: "Passionate about UX/UI", score: 95 },
    ],
  },
  {
    id: 6,
    question: "How creative do you consider yourself?",
    category: "Creativity",
    options: [
      { text: "I prefer structure", score: 30 },
      { text: "Occasionally creative", score: 50 },
      { text: "Frequently innovative", score: 75 },
      { text: "Highly creative thinker", score: 95 },
    ],
  },
];

const BIPC_QUESTIONS = [
  {
    id: 1,
    question: "How interested are you in biology and life sciences?",
    category: "Biology",
    options: [
      { text: "Not interested", score: 15 },
      { text: "Basic understanding", score: 45 },
      { text: "Fascinated by living systems", score: 75 },
      { text: "Want to pursue medicine/biotech", score: 95 },
    ],
  },
  {
    id: 2,
    question: "How comfortable are you with chemistry?",
    category: "Chemistry",
    options: [
      { text: "Chemistry is difficult for me", score: 20 },
      { text: "I can manage basics", score: 45 },
      { text: "Good grasp of concepts", score: 70 },
      { text: "Chemistry is my strength", score: 95 },
    ],
  },
  {
    id: 3,
    question: "How do you approach problem-solving?",
    category: "Problem Solving",
    options: [
      { text: "I struggle with complex problems", score: 25 },
      { text: "I can solve simple ones", score: 50 },
      { text: "I enjoy logical challenges", score: 75 },
      { text: "I thrive on hard problems", score: 95 },
    ],
  },
  {
    id: 4,
    question: "Rate your communication and interpersonal skills",
    category: "Communication",
    options: [
      { text: "I prefer working alone", score: 30 },
      { text: "Okay in small groups", score: 50 },
      { text: "Good at explaining ideas", score: 75 },
      { text: "Excellent at connecting with people", score: 92 },
    ],
  },
  {
    id: 5,
    question: "How comfortable are you with data and research?",
    category: "Data Analysis",
    options: [
      { text: "No experience with data", score: 15 },
      { text: "Basic spreadsheets", score: 40 },
      { text: "Research and analysis", score: 70 },
      { text: "Advanced data interpretation", score: 95 },
    ],
  },
  {
    id: 6,
    question: "How empathetic and caring are you toward others?",
    category: "Empathy",
    options: [
      { text: "I focus on tasks over people", score: 25 },
      { text: "I care about others", score: 50 },
      { text: "I listen and support well", score: 75 },
      { text: "Empathy is my strength", score: 95 },
    ],
  },
];

const COMMERCE_QUESTIONS = [
  {
    id: 1,
    question: "How comfortable are you with numbers and data analysis?",
    category: "Data Analysis",
    options: [
      { text: "I avoid numbers", score: 15 },
      { text: "Basic calculations", score: 40 },
      { text: "Spreadsheets and accounts", score: 70 },
      { text: "Financial modeling and analysis", score: 95 },
    ],
  },
  {
    id: 2,
    question: "How do you approach problem-solving in business contexts?",
    category: "Problem Solving",
    options: [
      { text: "I struggle with complex problems", score: 25 },
      { text: "I can solve simple ones", score: 50 },
      { text: "I enjoy logical challenges", score: 75 },
      { text: "I thrive on hard problems", score: 95 },
    ],
  },
  {
    id: 3,
    question: "Rate your communication and presentation skills",
    category: "Communication",
    options: [
      { text: "I prefer working alone", score: 30 },
      { text: "Okay in small groups", score: 50 },
      { text: "Good at presenting ideas", score: 75 },
      { text: "Excellent leader & speaker", score: 92 },
    ],
  },
  {
    id: 4,
    question: "How interested are you in business, money, and markets?",
    category: "Business Sense",
    options: [
      { text: "I don't care about business", score: 15 },
      { text: "I understand basic economics", score: 45 },
      { text: "I enjoy markets and startups", score: 75 },
      { text: "I dream of running a business", score: 95 },
    ],
  },
  {
    id: 5,
    question: "How creative do you consider yourself?",
    category: "Creativity",
    options: [
      { text: "I prefer structure", score: 30 },
      { text: "Occasionally creative", score: 50 },
      { text: "Frequently innovative", score: 75 },
      { text: "Highly creative thinker", score: 95 },
    ],
  },
  {
    id: 6,
    question: "How comfortable are you leading a team or project?",
    category: "Leadership",
    options: [
      { text: "I prefer following instructions", score: 20 },
      { text: "I can lead small tasks", score: 45 },
      { text: "I enjoy leading projects", score: 70 },
      { text: "Natural leader", score: 95 },
    ],
  },
];

const ARTS_QUESTIONS = [
  {
    id: 1,
    question: "How would you describe your writing and communication skills?",
    category: "Communication",
    options: [
      { text: "I'm shy and prefer working alone", score: 25 },
      { text: "I can communicate when needed", score: 50 },
      { text: "Good at explaining and presenting", score: 75 },
      { text: "I love debating, speaking, and writing", score: 95 },
    ],
  },
  {
    id: 2,
    question: "How creative do you consider yourself?",
    category: "Creativity",
    options: [
      { text: "Not very creative", score: 20 },
      { text: "Sometimes I enjoy creative things", score: 45 },
      { text: "I regularly draw, write, or create", score: 75 },
      { text: "Creativity is my identity", score: 95 },
    ],
  },
  {
    id: 3,
    question: "How do you approach problem-solving?",
    category: "Problem Solving",
    options: [
      { text: "I prefer following instructions", score: 25 },
      { text: "I can solve simple problems", score: 50 },
      { text: "I enjoy figuring things out logically", score: 75 },
      { text: "I love puzzles and analysis", score: 95 },
    ],
  },
  {
    id: 4,
    question: "How comfortable are you with research and data?",
    category: "Data Analysis",
    options: [
      { text: "I avoid research", score: 15 },
      { text: "Basic information gathering", score: 40 },
      { text: "I enjoy researching topics", score: 70 },
      { text: "In-depth analysis and synthesis", score: 95 },
    ],
  },
  {
    id: 5,
    question: "How interested are you in art, design, or media?",
    category: "Design",
    options: [
      { text: "Not interested", score: 15 },
      { text: "Somewhat interested", score: 45 },
      { text: "I enjoy creating visual content", score: 75 },
      { text: "Passionate about art and media", score: 95 },
    ],
  },
  {
    id: 6,
    question: "How comfortable are you leading discussions or group activities?",
    category: "Leadership",
    options: [
      { text: "I prefer participating", score: 20 },
      { text: "I can lead small groups", score: 45 },
      { text: "I enjoy leading activities", score: 70 },
      { text: "Natural facilitator", score: 95 },
    ],
  },
];

const QUESTIONS_BY_STREAM: Record<string, typeof MPC_QUESTIONS> = {
  "MPC (Science - Maths)": MPC_QUESTIONS,
  "BiPC (Science - Biology)": BIPC_QUESTIONS,
  Commerce: COMMERCE_QUESTIONS,
  "Arts / Humanities": ARTS_QUESTIONS,
};

const SkillAssessment = ({ onComplete, stream }: SkillAssessmentProps) => {
  const questions = stream ? QUESTIONS_BY_STREAM[stream] ?? MPC_QUESTIONS : MPC_QUESTIONS;
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const progress = ((currentQ) / questions.length) * 100;
  const q = questions[currentQ];

  const handleNext = () => {
    if (selectedOption === null) return;
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQ + 1 >= questions.length) {
      const scores: SkillScore[] = questions.map((q, i) => ({
        category: q.category,
        score: q.options[newAnswers[i]].score,
      }));
      onComplete(scores);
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
    <section id="assessment" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Zap className="inline w-8 h-8 text-emerald mr-2" />
            Skills & Interests Check
          </h2>
          <p className="text-deep">
            This is not an exam. Answer what sounds most like you today so we can suggest careers to explore.
          </p>
        </motion.div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-deep mb-2 font-mono">
            <span>Question {currentQ + 1} / {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-emerald" />
        </div>

        {/* Question Card */}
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
                {currentQ + 1 >= questions.length ? "See Career Ideas" : "Next"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SkillAssessment;
