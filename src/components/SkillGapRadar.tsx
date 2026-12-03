import { useState } from "react";
import { motion } from "framer-motion";
import { Radar, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREER_NAMES } from "@/lib/careers";
import { CAREER_SKILL_REQUIREMENTS, getOfflineSkillTips } from "@/lib/offlineCareerGuidance";

const CAREERS = CAREER_NAMES;

const CAREER_TARGETS = CAREER_SKILL_REQUIREMENTS;
type SkillGap = { skill: string; yours: number; required: number; gap: number };

const SkillGapRadar = () => {
  const [career, setCareer] = useState("");
  const [selfRatings, setSelfRatings] = useState<Record<string, number>>({});
  const [step, setStep] = useState<"select" | "rate" | "result">("select");
  const [gaps, setGaps] = useState<SkillGap[]>([]);
  const [aiTips, setAiTips] = useState("");

  const skills = career ? Object.keys(CAREER_TARGETS[career] || {}) : [];

  const handleSelectCareer = (c: string) => {
    setCareer(c);
    const reqs = CAREER_TARGETS[c] || {};
    const initial: Record<string, number> = {};
    Object.keys(reqs).forEach((s) => (initial[s] = 50));
    setSelfRatings(initial);
    setStep("rate");
  };

  const handleAnalyze = () => {
    const reqs = CAREER_TARGETS[career];
    const computed: SkillGap[] = Object.entries(reqs).map(([skill, required]) => ({
      skill,
      yours: selfRatings[skill] || 0,
      required,
      gap: Math.max(0, required - (selfRatings[skill] || 0)),
    }));
    computed.sort((a, b) => b.gap - a.gap);
    setGaps(computed);
    setAiTips(getOfflineSkillTips(career, computed));
    setStep("result");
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
            Pick a career and get static, offline skill targets and school-level project ideas.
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
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gold inline-block border border-dashed border-gold" /> Indicative target</span>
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

            {/* Offline next steps */}
            <div className="bg-champagne border-champagne rounded-xl p-6">
              <h3 className="font-semibold mb-3">Offline ideas for what to learn next</h3>
              <div className="text-sm text-muted-foreground whitespace-pre-wrap">{aiTips}</div>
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
