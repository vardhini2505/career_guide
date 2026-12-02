import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Upload, Loader2, CheckCircle, XCircle, ArrowRight, RotateCcw, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { parseResumeAnalysis, readFunctionError, type ResumeAnalysis } from "@/lib/aiSchemas";
import { CAREER_NAMES } from "@/lib/careers";
import { toast } from "@/hooks/use-toast";

const TARGET_CAREERS = CAREER_NAMES;

const MAX_FILE_BYTES = 1_000_000;

const ResumeDoctor = () => {
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [targetCareer, setTargetCareer] = useState("AI / ML Engineer");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (resumeText.trim().length < 20) {
      toast({ variant: "destructive", title: "Too short", description: "Please add at least a few lines about yourself." });
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const { data, error } = await supabase.functions.invoke("resume-analyze", {
        body: { resume_text: resumeText, target_career: targetCareer },
      });

      if (error) throw error;

      const functionError = readFunctionError(data);
      if (functionError) {
        toast({ variant: "destructive", title: "Error", description: functionError });
        return;
      }

      const parsed = parseResumeAnalysis(data?.analysis);
      if (!parsed) {
        toast({
          variant: "destructive",
          title: "Unexpected response",
          description: "The analysis came back in an unreadable format. Please try again.",
        });
        return;
      }

      setAnalysis(parsed);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e instanceof Error && e.message ? e.message : "Failed to check profile",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;

    const looksLikeText = /\.(txt|md|markdown)$/i.test(file.name) || file.type.startsWith("text/");
    if (!looksLikeText) {
      toast({
        variant: "destructive",
        title: "Unsupported file",
        description: "Upload a .txt or .md file, or paste your profile text below.",
      });
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: "Please upload a file smaller than 1 MB.",
      });
      return;
    }

    try {
      const text = await file.text();
      if (text.trim().length < 20) {
        toast({ variant: "destructive", title: "File looks empty", description: "That file does not contain enough text to analyze." });
        return;
      }
      setResumeText(text);
      setFileName(file.name);
      toast({ title: "Profile loaded", description: `${file.name} is ready to check.` });
    } catch {
      toast({ variant: "destructive", title: "Could not read file", description: "Try pasting your profile text instead." });
    }
  };

  const handleReset = () => {
    setResumeText("");
    setFileName(null);
    setAnalysis(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald";
    if (score >= 60) return "text-gold";
    return "text-deep";
  };

  return (
    <section id="resume" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <FileText className="inline w-8 h-8 text-emerald mr-2" />
            AI Profile Doctor
          </h2>
          <p className="text-muted-foreground">
            Paste your school achievements, projects, activities and skills — AI shows your strengths and what to build next.
          </p>
        </motion.div>

        {!analysis ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-champagne border-champagne rounded-xl p-8"
          >
            {/* Target career selection */}
            <div className="mb-6">
              <label className="text-sm font-semibold mb-3 block">
                <Target className="inline w-4 h-4 mr-1 text-emerald" />
                Dream Career to Aim For
              </label>
              <div className="flex flex-wrap gap-2">
                {TARGET_CAREERS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setTargetCareer(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                      targetCareer === c
                        ? "bg-emerald/20 text-emerald border border-emerald/30"
                        : "bg-champagne text-deep border-champagne hover:border-emerald/30"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Resume input */}
            <div className="mb-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <label className="text-sm font-semibold">
                  <Upload className="inline w-4 h-4 mr-1 text-emerald" />
                  Your Profile
                </label>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.md,.markdown,text/plain,text/markdown"
                    className="hidden"
                    onChange={(event) => {
                      void handleFile(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-emerald/30 text-emerald hover:bg-emerald/10"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload .txt / .md
                  </Button>
                </div>
              </div>
              <Textarea
                placeholder="Paste your achievements, school projects, activities, skills and interests here..."
                value={resumeText}
                onChange={(e) => {
                  setResumeText(e.target.value);
                  if (fileName) setFileName(null);
                }}
                rows={10}
                className="bg-champagne/30 border-champagne focus:border-emerald resize-none font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground mt-2">
                {fileName
                  ? `Loaded from ${fileName}. You can edit the text before checking.`
                  : "Tip: include subjects you enjoy, school projects, competitions, clubs, hobbies and any skills you are learning."}
              </p>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={loading || resumeText.trim().length < 20}
              className="w-full bg-gradient-emerald-to-gold text-ivory font-semibold py-6"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Reading your profile...
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5 mr-2" />
                  Check My Profile
                </>
              )}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Overall score */}
            <div className="bg-champagne border-champagne rounded-xl p-8 text-center">
              <div className={`text-6xl font-bold font-mono mb-2 ${getScoreColor(analysis.overall_score)}`}>
                {analysis.overall_score}
                <span className="text-2xl text-muted-foreground">/100</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Profile Score for {targetCareer}</p>
              <p className="text-sm max-w-lg mx-auto">{analysis.summary}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Skills found */}
              <div className="bg-champagne border-champagne rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald" />
                  Skills Detected ({analysis.skills_found.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.skills_found.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-emerald/10 text-emerald border border-emerald/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing skills */}
              <div className="bg-champagne border-champagne rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-destructive" />
                  Missing Skills for {targetCareer}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.missing_skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-destructive/10 text-destructive border border-destructive/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Skill scores */}
            {analysis.skill_scores.length > 0 && (
              <div className="bg-champagne border-champagne rounded-xl p-6">
                <h3 className="font-semibold mb-4">Skill Category Scores</h3>
                <div className="space-y-3">
                  {analysis.skill_scores.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{s.name}</span>
                        <span className={`font-mono font-bold ${getScoreColor(s.score)}`}>{s.score}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-champagne overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.score}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-emerald-to-gold"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Improvements */}
            {analysis.improvements.length > 0 && (
              <div className="bg-champagne border-champagne rounded-xl p-6">
                <h3 className="font-semibold mb-4">Suggested Improvements</h3>
                <div className="space-y-4">
                  {analysis.improvements.map((imp, i) => (
                    <div key={i} className="rounded-lg bg-champagne/30 p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-deep line-through">{imp.before}</p>
                      </div>
                      <div className="flex items-center justify-center my-2">
                        <ArrowRight className="w-4 h-4 text-emerald" />
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-emerald mt-0.5 flex-shrink-0" />
                        <p className="text-sm font-medium">{imp.after}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Career fit */}
            <div className="bg-champagne border-champagne rounded-xl p-6">
              <h3 className="font-semibold mb-2">Career Fit for Your Profile</h3>
              <p className="text-sm text-muted-foreground">{analysis.career_fit}</p>
            </div>

            {/* Reset */}
            <div className="text-center">
              <Button onClick={handleReset} variant="outline" className="border-emerald/30 text-emerald hover:bg-emerald/10">
                <RotateCcw className="w-4 h-4 mr-2" />
                Check Another Profile
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ResumeDoctor;
