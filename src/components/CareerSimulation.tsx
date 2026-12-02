import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, ArrowRight, RotateCcw, TrendingUp, Trophy, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

interface Decision {
  text: string;
  outcome: Outcome;
}

interface Scenario {
  id: string;
  year: number;
  title: string;
  description: string;
  decisions: Decision[];
}

interface Outcome {
  title: string;
  salaryBoost: number;
  skillsGained: string[];
  nextScenarioId: string | null;
}

interface CareerState {
  role: string;
  salary: number;
  year: number;
  skills: string[];
  history: { year: number; salary: number; role: string; decision: string }[];
}

const scenarios: Record<string, Scenario> = {
  start: {
    id: "start",
    year: 1,
    title: "Your Journey Begins",
    description: "You've just graduated. Choose your first step into the tech world.",
    decisions: [
      {
        text: "🤖 Join an AI startup as Junior ML Engineer",
        outcome: { title: "AI Startup Path", salaryBoost: 600000, skillsGained: ["Python", "ML Basics", "Fast-paced env"], nextScenarioId: "y2_ai" },
      },
      {
        text: "💻 Join a product company as Software Developer",
        outcome: { title: "Product Dev Path", salaryBoost: 500000, skillsGained: ["Full Stack", "System Design", "Agile"], nextScenarioId: "y2_dev" },
      },
      {
        text: "📊 Take a Data Analyst role at a consulting firm",
        outcome: { title: "Data Analytics Path", salaryBoost: 450000, skillsGained: ["SQL", "Tableau", "Business Analysis"], nextScenarioId: "y2_data" },
      },
    ],
  },
  y2_ai: {
    id: "y2_ai",
    year: 2,
    title: "Year 2 — Growing in AI",
    description: "You've shipped your first ML model to production. What's next?",
    decisions: [
      {
        text: "📚 Pursue a Master's in AI (part-time)",
        outcome: { title: "Academic + Industry", salaryBoost: 300000, skillsGained: ["Research", "Deep Learning", "NLP"], nextScenarioId: "y3_ai_research" },
      },
      {
        text: "🚀 Lead an ML project at the startup",
        outcome: { title: "Leadership Track", salaryBoost: 500000, skillsGained: ["MLOps", "Team Lead", "Architecture"], nextScenarioId: "y3_ai_lead" },
      },
    ],
  },
  y2_dev: {
    id: "y2_dev",
    year: 2,
    title: "Year 2 — Leveling Up",
    description: "You've become proficient in building scalable systems. Choose your path.",
    decisions: [
      {
        text: "☁️ Specialize in Cloud & DevOps",
        outcome: { title: "Cloud Specialist", salaryBoost: 450000, skillsGained: ["AWS", "Kubernetes", "CI/CD"], nextScenarioId: "y3_cloud" },
      },
      {
        text: "🎨 Transition to Full-Stack with UI focus",
        outcome: { title: "Full-Stack Expert", salaryBoost: 400000, skillsGained: ["React", "UX Design", "TypeScript"], nextScenarioId: "y3_fullstack" },
      },
    ],
  },
  y2_data: {
    id: "y2_data",
    year: 2,
    title: "Year 2 — Data Mastery",
    description: "Your dashboards are driving business decisions. What's your next move?",
    decisions: [
      {
        text: "🧠 Transition into Data Science & ML",
        outcome: { title: "Data Science Pivot", salaryBoost: 400000, skillsGained: ["Scikit-learn", "Statistics", "Python"], nextScenarioId: "y3_ai_research" },
      },
      {
        text: "📋 Move into Product Management",
        outcome: { title: "Product Leader", salaryBoost: 500000, skillsGained: ["Strategy", "Roadmapping", "Stakeholders"], nextScenarioId: "y3_pm" },
      },
    ],
  },
  y3_ai_research: {
    id: "y3_ai_research",
    year: 3,
    title: "Year 3 — Deep Expertise",
    description: "Your research paper got accepted at a conference! Choose wisely.",
    decisions: [
      {
        text: "🏢 Join a FAANG company as Senior ML Engineer",
        outcome: { title: "FAANG ML Engineer", salaryBoost: 1200000, skillsGained: ["LLMs", "Scale", "Impact"], nextScenarioId: "y5_senior" },
      },
      {
        text: "🔬 Continue research — aim for AI Scientist role",
        outcome: { title: "AI Researcher", salaryBoost: 800000, skillsGained: ["Publications", "Novel architectures", "PhD track"], nextScenarioId: "y5_researcher" },
      },
    ],
  },
  y3_ai_lead: {
    id: "y3_ai_lead",
    year: 3,
    title: "Year 3 — Leadership Growth",
    description: "Your team shipped a product that generated ₹5Cr in revenue.",
    decisions: [
      {
        text: "🦄 Co-found an AI startup",
        outcome: { title: "AI Co-Founder", salaryBoost: 600000, skillsGained: ["Fundraising", "Product Vision", "Hiring"], nextScenarioId: "y5_founder" },
      },
      {
        text: "📈 Join a unicorn as Engineering Manager",
        outcome: { title: "Engineering Manager", salaryBoost: 1000000, skillsGained: ["People Mgmt", "Strategy", "OKRs"], nextScenarioId: "y5_senior" },
      },
    ],
  },
  y3_cloud: {
    id: "y3_cloud",
    year: 3,
    title: "Year 3 — Cloud Native",
    description: "You've migrated 3 products to the cloud, saving 40% infra costs.",
    decisions: [
      {
        text: "🔒 Pivot to Cloud Security",
        outcome: { title: "Security Engineer", salaryBoost: 800000, skillsGained: ["Zero Trust", "Compliance", "Pen Testing"], nextScenarioId: "y5_senior" },
      },
      {
        text: "⚡ Become a Platform Engineer",
        outcome: { title: "Platform Engineer", salaryBoost: 700000, skillsGained: ["Terraform", "Service Mesh", "SRE"], nextScenarioId: "y5_senior" },
      },
    ],
  },
  y3_fullstack: {
    id: "y3_fullstack",
    year: 3,
    title: "Year 3 — Product Builder",
    description: "You built a side project that went viral with 100K users.",
    decisions: [
      {
        text: "🚀 Launch your own SaaS product",
        outcome: { title: "SaaS Founder", salaryBoost: 400000, skillsGained: ["Entrepreneurship", "Marketing", "Revenue"], nextScenarioId: "y5_founder" },
      },
      {
        text: "🎯 Join a top startup as Lead Engineer",
        outcome: { title: "Lead Engineer", salaryBoost: 900000, skillsGained: ["Architecture", "Mentoring", "Scale"], nextScenarioId: "y5_senior" },
      },
    ],
  },
  y3_pm: {
    id: "y3_pm",
    year: 3,
    title: "Year 3 — Product Vision",
    description: "Your product feature increased revenue by 30%.",
    decisions: [
      {
        text: "🌍 Move to a global tech company",
        outcome: { title: "Senior PM", salaryBoost: 1000000, skillsGained: ["Global teams", "Enterprise", "Vision"], nextScenarioId: "y5_senior" },
      },
      {
        text: "🎮 Build your own product",
        outcome: { title: "Founder", salaryBoost: 300000, skillsGained: ["Bootstrapping", "Customer Dev", "GTM"], nextScenarioId: "y5_founder" },
      },
    ],
  },
  y5_senior: {
    id: "y5_senior",
    year: 5,
    title: "Year 5 — Senior Leader",
    description: "You're now a senior technical leader. The future is bright.",
    decisions: [
      {
        text: "🏆 Push for Director / VP role",
        outcome: { title: "VP of Engineering", salaryBoost: 1500000, skillsGained: ["Executive presence", "P&L", "Board reporting"], nextScenarioId: null },
      },
      {
        text: "🌟 Become a Staff / Principal Engineer",
        outcome: { title: "Staff Engineer", salaryBoost: 1200000, skillsGained: ["Technical vision", "Cross-org impact", "Mentorship"], nextScenarioId: null },
      },
    ],
  },
  y5_researcher: {
    id: "y5_researcher",
    year: 5,
    title: "Year 5 — Research Impact",
    description: "Your work is cited 500+ times. You're shaping the future of AI.",
    decisions: [
      {
        text: "🏛️ Join a top AI lab (DeepMind / OpenAI)",
        outcome: { title: "Research Scientist", salaryBoost: 1500000, skillsGained: ["Frontier research", "AGI", "Impact"], nextScenarioId: null },
      },
      {
        text: "🎓 Become a Professor + Consultant",
        outcome: { title: "AI Professor", salaryBoost: 800000, skillsGained: ["Teaching", "Industry consulting", "Grants"], nextScenarioId: null },
      },
    ],
  },
  y5_founder: {
    id: "y5_founder",
    year: 5,
    title: "Year 5 — Startup Journey",
    description: "Your startup has real traction. Time for the big decision.",
    decisions: [
      {
        text: "💰 Raise Series A funding",
        outcome: { title: "Funded CEO", salaryBoost: 1000000, skillsGained: ["VC network", "Scaling", "Hiring 50+"], nextScenarioId: null },
      },
      {
        text: "🏖️ Stay bootstrapped & profitable",
        outcome: { title: "Indie Founder", salaryBoost: 2000000, skillsGained: ["Freedom", "Profitability", "Work-life balance"], nextScenarioId: null },
      },
    ],
  },
};

const INITIAL_SALARY = 400000;

const CareerSimulation = () => {
  const [gameState, setGameState] = useState<"idle" | "playing" | "finished">("idle");
  const [currentScenarioId, setCurrentScenarioId] = useState("start");
  const [careerState, setCareerState] = useState<CareerState>({
    role: "Fresh Graduate",
    salary: INITIAL_SALARY,
    year: 0,
    skills: [],
    history: [{ year: 0, salary: INITIAL_SALARY, role: "Fresh Graduate", decision: "Graduated" }],
  });

  const currentScenario = scenarios[currentScenarioId];

  const handleDecision = (decision: Decision) => {
    const { outcome } = decision;
    const newSalary = careerState.salary + outcome.salaryBoost;
    const newYear = currentScenario.year;
    const newHistory = [
      ...careerState.history,
      { year: newYear, salary: newSalary, role: outcome.title, decision: decision.text.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\u200D]+\s*/u, "") },
    ];

    const newState: CareerState = {
      role: outcome.title,
      salary: newSalary,
      year: newYear,
      skills: [...careerState.skills, ...outcome.skillsGained],
      history: newHistory,
    };

    setCareerState(newState);

    if (outcome.nextScenarioId) {
      setCurrentScenarioId(outcome.nextScenarioId);
    } else {
      setGameState("finished");
    }
  };

  const startGame = () => {
    setGameState("playing");
    setCurrentScenarioId("start");
    setCareerState({
      role: "Fresh Graduate",
      salary: INITIAL_SALARY,
      year: 0,
      skills: [],
      history: [{ year: 0, salary: INITIAL_SALARY, role: "Fresh Graduate", decision: "Graduated" }],
    });
  };

  const formatSalary = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  // Generate projection data from history
  const projectionData = careerState.history.map((h) => ({
    year: `Year ${h.year}`,
    salary: h.salary,
  }));

  // Add future projection for finished state
  if (gameState === "finished") {
    const lastSalary = careerState.salary;
    projectionData.push(
      { year: "Year 7", salary: Math.round(lastSalary * 1.25) },
      { year: "Year 10", salary: Math.round(lastSalary * 1.8) }
    );
  }

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Gamepad2 className="inline w-8 h-8 text-emerald mr-2" />
            Future Path Simulator
          </h2>
          <p className="text-muted-foreground">
            Try different choices after Class 12 and see where they could lead. It's a game, not a prediction.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* IDLE STATE */}
          {gameState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-champagne border-champagne rounded-xl p-10 text-center"
            >
              <Sparkles className="w-12 h-12 text-emerald mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Ready to imagine your future?</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Make choices at each stage and see how salary, skills and your role could change over 5+ years.
                Every path is possible — this is just for exploration.
              </p>
              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-emerald-to-gold text-ivory font-semibold text-lg px-8 py-6"
              >
                <Gamepad2 className="w-5 h-5 mr-2" />
                Start Simulation
              </Button>
            </motion.div>
          )}

          {/* PLAYING STATE */}
          {gameState === "playing" && currentScenario && (
            <motion.div
              key={currentScenarioId}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              {/* Status bar */}
              <div className="flex flex-wrap gap-4 mb-6 justify-center">
                <div className="glass rounded-lg px-4 py-2 text-sm">
                  <span className="text-muted-foreground">Role: </span>
                  <span className="font-semibold text-deep">{careerState.role}</span>
                </div>
                <div className="glass rounded-lg px-4 py-2 text-sm">
                  <span className="text-muted-foreground">Salary: </span>
                  <span className="font-bold font-mono text-emerald">{formatSalary(careerState.salary)}</span>
                </div>
                <div className="glass rounded-lg px-4 py-2 text-sm">
                  <span className="text-muted-foreground">Skills: </span>
                  <span className="font-mono text-deep">{careerState.skills.length}</span>
                </div>
              </div>

              {/* Scenario card */}
              <div className="bg-champagne border-champagne rounded-xl p-8">
                <p className="text-xs font-mono text-emerald mb-2">YEAR {currentScenario.year}</p>
                <h3 className="text-xl font-bold mb-2">{currentScenario.title}</h3>
                <p className="text-muted-foreground mb-8">{currentScenario.description}</p>

                <div className="space-y-3">
                  {currentScenario.decisions.map((decision, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      onClick={() => handleDecision(decision)}
                      className="w-full text-left p-5 rounded-lg border border-champagne hover:border-emerald hover:bg-emerald/5 bg-champagne transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{decision.text}</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-emerald transition-colors" />
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {decision.outcome.skillsGained.map((skill) => (
                          <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-emerald/10 text-emerald font-mono">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Mini salary chart */}
              {careerState.history.length > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-champagne border-champagne rounded-xl p-6 mt-6"
                >
                  <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald" />
                    Your Salary Growth
                  </h4>
                  <ResponsiveContainer width="100%" height={140}>
                    <AreaChart data={projectionData}>
                      <defs>
                        <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1B5E3F" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#C5A059" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" tick={{ fill: "#0F3826", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip
                        contentStyle={{ background: "#FAF6EE", border: "1px solid #E8DEC8", borderRadius: 8, color: "#0F3826" }}
                        formatter={(value: number) => [formatSalary(value), "Salary"]}
                      />
                      <Area type="monotone" dataKey="salary" stroke="#1B5E3F" fill="url(#salaryGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* FINISHED STATE */}
          {gameState === "finished" && (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Final result card */}
              <div className="bg-champagne rounded-xl p-8 text-center mb-8 border border-emerald/20 shadow-glow-emerald">
                <Trophy className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-1">Simulation Complete!</h3>
                <p className="text-muted-foreground mb-6">Here's one possible career trajectory</p>

                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div>
                    <div className="text-3xl font-bold font-mono text-emerald">{formatSalary(careerState.salary)}</div>
                    <div className="text-xs text-muted-foreground mt-1">Final Salary (Year {careerState.year})</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold font-mono text-accent">{careerState.skills.length}</div>
                    <div className="text-xs text-muted-foreground mt-1">Skills Acquired</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold font-mono text-gold">{formatSalary(projectionData[projectionData.length - 1]?.salary || 0)}</div>
                    <div className="text-xs text-muted-foreground mt-1">Projected (Year 10)</div>
                  </div>
                </div>

                {/* Final role */}
                <div className="glass rounded-lg p-4 inline-block mb-6">
                  <span className="text-sm text-muted-foreground">Final Role: </span>
                  <span className="font-bold text-lg text-deep">{careerState.role}</span>
                </div>
              </div>

              {/* Salary projection chart */}
              <div className="bg-champagne border-champagne rounded-xl p-6 mb-8">
                <h4 className="font-semibold mb-1 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald" />
                  Salary Projection
                </h4>
                <p className="text-xs text-muted-foreground mb-6 font-mono">Based on your career decisions</p>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={projectionData}>
                    <defs>
                      <linearGradient id="salaryGradFinal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1B5E3F" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#C5A059" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" tick={{ fill: "#0F3826", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#0F3826", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatSalary(v)} width={60} />
                    <Tooltip
                      contentStyle={{ background: "#FAF6EE", border: "1px solid #E8DEC8", borderRadius: 8, color: "#0F3826" }}
                      formatter={(value: number) => [formatSalary(value), "Salary"]}
                    />
                    <Area type="monotone" dataKey="salary" stroke="#1B5E3F" fill="url(#salaryGradFinal)" strokeWidth={2.5} dot={{ fill: "#1B5E3F", r: 4 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Decision timeline */}
              <div className="bg-champagne border-champagne rounded-xl p-6 mb-8">
                <h4 className="font-semibold mb-4">Your Journey</h4>
                <div className="space-y-3">
                  {careerState.history.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-3 rounded-lg bg-champagne/30"
                    >
                      <span className="font-mono text-xs text-emerald w-14 flex-shrink-0">Year {h.year}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{h.role}</p>
                        <p className="text-xs text-muted-foreground">{h.decision}</p>
                      </div>
                      <span className="font-mono text-sm font-bold text-emerald">{formatSalary(h.salary)}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills earned */}
              <div className="bg-champagne border-champagne rounded-xl p-6 mb-8">
                <h4 className="font-semibold mb-4">Skills Acquired</h4>
                <div className="flex flex-wrap gap-2">
                  {careerState.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-emerald/10 text-emerald border border-emerald/20"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <Button onClick={startGame} variant="outline" size="lg" className="border-emerald/30 text-emerald hover:bg-emerald/10">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Play Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CareerSimulation;
