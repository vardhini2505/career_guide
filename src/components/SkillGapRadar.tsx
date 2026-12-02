import { useState } from "react";
import { motion } from "framer-motion";
import { Radar, Loader2, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { parseSkillGapTips, readFunctionError } from "@/lib/aiSchemas";
import { CAREER_NAMES } from "@/lib/careers";
import { toast } from "@/hooks/use-toast";

const CAREERS = CAREER_NAMES;

// Industry requirements per career (out of 100)
const INDUSTRY_REQUIREMENTS: Record<string, Record<string, number>> = {
  "AI / ML Engineer": { "Python": 95, "Linear Algebra": 90, "Deep Learning": 88, "Statistics": 85, "Data Structures": 80, "MLOps": 75, "Research": 70, "Communication": 60 },
  "Data Scientist": { "Python": 90, "Statistics": 95, "SQL": 88, "Visualization": 85, "ML Basics": 80, "Business Sense": 75, "Communication": 70, "Domain Knowledge": 65 },
  "Full-Stack Developer": { "JavaScript": 95, "React/Vue": 90, "Node.js": 85, "Databases": 85, "APIs": 88, "Git": 80, "CSS/Design": 75, "DevOps": 65 },
  "Cloud Engineer": { "AWS/Azure/GCP": 95, "Networking": 90, "Linux": 88, "Containers": 85, "IaC": 82, "Security": 80, "Scripting": 75, "Monitoring": 70 },
  "Cybersecurity Analyst": { "Networking": 95, "Linux": 90, "Security Tools": 88, "Scripting": 82, "Incident Response": 85, "Compliance": 78, "Forensics": 72, "Communication": 65 },
  "Product Manager": { "Strategy": 95, "Communication": 92, "Analytics": 85, "UX Sense": 80, "Technical Literacy": 75, "Leadership": 88, "Market Research": 82, "Agile": 78 },
  "UX/UI Designer": { "Figma/Sketch": 95, "User Research": 90, "Prototyping": 88, "Visual Design": 92, "Interaction Design": 85, "CSS/HTML": 72, "Accessibility": 78, "Communication": 70 },
  "Doctor (MBBS)": { "Biology": 95, "Chemistry": 90, "Communication": 85, "Problem Solving": 88, "Empathy": 90, "Research": 75 },
  "Pharmacist / Biotech Researcher": { "Biology": 92, "Chemistry": 90, "Lab Techniques": 88, "Data Analysis": 80, "Attention to Detail": 85, "Communication": 72 },
  "Biomedical Engineer": { "Physics": 90, "Maths": 88, "Programming": 82, "Electronics": 85, "Biology": 78, "Problem Solving": 88 },
  "Chartered Accountant": { "Accounting": 95, "Taxation": 88, "Audit": 85, "Excel": 90, "Attention to Detail": 92, "Communication": 75 },
  "Financial Analyst": { "Excel/Modelling": 92, "Statistics": 88, "Accounting": 85, "Markets": 82, "Communication": 78, "Research": 80 },
  "Business Manager / Entrepreneur": { "Leadership": 90, "Communication": 88, "Marketing": 82, "Finance": 80, "Problem Solving": 85, "Creativity": 78 },
  "Lawyer": { "Legal Reasoning": 92, "Writing": 90, "Speaking": 88, "Research": 85, "Attention to Detail": 86, "Ethics": 80 },
  "Journalist / Content Creator": { "Writing": 92, "Communication": 90, "Research": 85, "Creativity": 88, "Digital Tools": 80, "Fact-checking": 84 },
  "Psychologist / Counsellor": { "Listening": 92, "Communication": 90, "Empathy": 90, "Research Methods": 80, "Ethics": 85, "Patience": 88 },
  "Civil Services (IAS/IPS)": { "General Knowledge": 90, "Writing": 88, "Communication": 85, "Leadership": 86, "Problem Solving": 84, "Current Affairs": 90 },
};

interface SkillGap {
  skill: string;
  yours: number;
  required: number;
  gap: number;
}

const SkillGapRadar = () => {
  const [career, setCareer] = useState("");
  const [selfRatings, setSelfRatings] = useState<Record<string, number>>({});
  const [step, setStep] = useState<"select" | "rate" | "result">("select");
  const [gaps, setGaps] = useState<SkillGap[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiTips, setAiTips] = useState("");

  const skills = career ? Object.keys(INDUSTRY_REQUIREMENTS[career] || {}) : [];

  const handleSelectCareer = (c: string) => {
    setCareer(c);
    const reqs = INDUSTRY_REQUIREMENTS[c] || {};
    const initial: Record<string, number> = {};
    Object.keys(reqs).forEach((s) => (initial[s] = 50));
    setSelfRatings(initial);
    setStep("rate");
  };

  const handleAnalyze = async () => {
    const reqs = INDUSTRY_REQUIREMENTS[career];
    const computed: SkillGap[] = Object.entries(reqs).map(([skill, required]) => ({
      skill,
      yours: selfRatings[skill] || 0,
      required,
      gap: Math.max(0, required - (selfRatings[skill] || 0)),
    }));
    computed.sort((a, b) => b.gap - a.gap);
    setGaps(computed);
    setStep("result");

    // Get AI tips from dedicated endpoint
    setLoading(true);
    try {
      const gapsPayload = computed
        .filter((g) => g.gap > 0)
        .map((g) => ({ skill: g.skill, yours: g.yours, required: g.required, gap: g.gap }));

      if (gapsPayload.length === 0) {
        setAiTips(
          "You rated yourself at or above the target for every skill in this career. Try another career, or revisit your ratings to find the next skill to grow.",
        );
        return;
      }

      const { data, error } = await supabase.functions.invoke("skill-gap-tips", {
        body: { career, gaps: gapsPayload },
      });

      if (error) throw error;

      const functionError = readFunctionError(data);
      if (functionError) {
        toast({ variant: "destructive", title: "Tips unavailable", description: functionError });
        return;
      }

      const tips = parseSkillGapTips(data);
      if (tips) setAiTips(tips);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Tips unavailable",
        description:
          e instanceof Error && e.message ? e.message : "You can still use the gap breakdown above.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep("select");
    setCareer("");
    setSelfRatings({});
    setGaps([]);
    setAiTips("");
  };

  // SVG radar chart
  const renderRadar = () => {
    const cx = 160, cy = 160, radius = 130;
    const n = gaps.length;
    const getPoint = (i: number, val: number) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const r = (val / 100) * radius;
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    };

    const reqPoly = gaps.map((_, i) => { const p = getPoint(i, gaps[i].required); return `${p.x},${p.y}`; }).join(" ");
    const yourPoly = gaps.map((_, i) => { const p = getPoint(i, gaps[i].yours); return `${p.x},${p.y}`; }).join(" ");
    const gridLevels = [25, 50, 75, 100];

    return (
      <svg width="320" height="320" viewBox="0 0 320 320" className="mx-auto">
        {gridLevels.map((l) => (
          <polygon key={l} points={Array.from({ length: n }, (_, i) => { const p = getPoint(i, l); return `${p.x},${p.y}`; }).join(" ")} fill="none" stroke="#E8DEC8" strokeWidth="1" />
        ))}
        {gaps.map((_, i) => { const p = getPoint(i, 100); return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E8DEC8" strokeWidth="1" />; })}

        {/* Required (industry) */}
        <motion.polygon initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} points={reqPoly} fill="hsl(39 48% 56% / 0.2)" stroke="#C5A059" strokeWidth="2" strokeDasharray="6 3" />

        {/* Yours */}
        <motion.polygon initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} points={yourPoly} fill="hsl(152 55% 24% / 0.2)" stroke="#1B5E3F" strokeWidth="2" />

        {/* Dots */}
        {gaps.map((g, i) => {
          const pr = getPoint(i, g.required);
          const py = getPoint(i, g.yours);
          return (
            <g key={i}>
              <circle cx={pr.x} cy={pr.y} r="3" fill="#C5A059" />
              <motion.circle initial={{ r: 0 }} animate={{ r: 4 }} transition={{ delay: 0.5 + i * 0.05 }} cx={py.x} cy={py.y} fill="#1B5E3F" />
            </g>
          );
        })}

        {/* Labels */}
        {gaps.map((g, i) => {
          const p = getPoint(i, 118);
          return (
            <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-[9px] font-mono">
              {g.skill.length > 12 ? g.skill.slice(0, 11) + "…" : g.skill}
            </text>
          );
        })}
      </svg>
    );
  };

  return (
    <section id="skillgap" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Radar className="inline w-8 h-8 text-emerald mr-2" />
            Skill Gap Explorer
          </h2>
          <p className="text-muted-foreground">
            Pick a dream career and see the skills to start building — even while you're still in school.
          </p>
        </motion.div>

        {step === "select" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-champagne border-champagne rounded-xl p-8">
            <h3 className="font-semibold text-lg mb-4 text-center">
              <Target className="inline w-5 h-5 mr-2 text-emerald" />
              Select your dream career
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CAREERS.map((c) => (
                <button key={c} onClick={() => handleSelectCareer(c)} className="p-4 rounded-lg border border-champagne hover:border-emerald hover:bg-emerald/5 bg-champagne transition-all text-left font-medium text-sm">
                  {c}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === "rate" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-champagne border-champagne rounded-xl p-8">
            <h3 className="font-semibold text-lg mb-2 text-center">Rate your skills for <span className="text-emerald">{career}</span></h3>
            <p className="text-xs text-muted-foreground text-center mb-2">Drag the sliders to self-assess each skill (0–100).</p>
            <p className="text-xs text-muted-foreground text-center mb-8">No experience needed — rate where you are today.</p>

            <div className="space-y-5 max-w-lg mx-auto">
              {skills.map((skill) => (
                <div key={skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill}</span>
                    <span className="font-mono text-emerald">{selfRatings[skill]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selfRatings[skill]}
                    onChange={(e) => setSelfRatings((prev) => ({ ...prev, [skill]: parseInt(e.target.value) }))}
                    className="w-full h-2 rounded-full appearance-none bg-champagne cursor-pointer accent-emerald"
                    style={{ accentColor: "#1B5E3F" }}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="ghost" onClick={handleReset} className="text-muted-foreground">Back</Button>
              <Button onClick={handleAnalyze} className="bg-gradient-emerald-to-gold text-ivory font-semibold">
                <Radar className="w-4 h-4 mr-2" /> Analyze Gaps
              </Button>
            </div>
          </motion.div>
        )}

        {step === "result" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Radar chart */}
            <div className="bg-champagne border-champagne rounded-xl p-8">
              <div className="flex justify-center gap-6 mb-4 text-xs">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald inline-block" /> Your Skills</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gold inline-block border border-dashed border-gold" /> Industry Required</span>
              </div>
              {renderRadar()}
            </div>

            {/* Gap table */}
            <div className="bg-champagne border-champagne rounded-xl p-6">
              <h3 className="font-semibold mb-4">Skill Gap Breakdown</h3>
              <div className="space-y-3">
                {gaps.map((g, i) => (
                  <motion.div key={g.skill} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-4">
                    <span className="text-sm w-32 flex-shrink-0 truncate">{g.skill}</span>
                    <div className="flex-1 h-3 rounded-full bg-champagne overflow-hidden relative">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${g.yours}%` }} transition={{ duration: 0.6, delay: 0.2 + i * 0.05 }} className="absolute h-full rounded-full bg-emerald/80" />
                      <div className="absolute h-full border-r-2 border-gold border-dashed" style={{ left: `${g.required}%` }} />
                    </div>
                    <span className={`font-mono text-xs w-12 text-right ${g.gap > 20 ? "text-destructive" : g.gap > 0 ? "text-gold" : "text-emerald"}`}>
                      {g.gap > 0 ? `-${g.gap}` : "✓"}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Tips */}
            <div className="bg-champagne border-champagne rounded-xl p-6">
              <h3 className="font-semibold mb-3">What to Learn Next</h3>
              {loading ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground py-4">
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating personalized tips...
                </div>
              ) : aiTips ? (
                <div className="text-sm text-muted-foreground whitespace-pre-wrap">{aiTips}</div>
              ) : (
                <p className="text-sm text-muted-foreground">Tips are unavailable right now. You can still use the gap breakdown above.</p>
              )}
            </div>

            <div className="text-center">
              <Button onClick={handleReset} variant="outline" className="border-emerald/30 text-emerald hover:bg-emerald/10">
                Try Another Career
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SkillGapRadar;
