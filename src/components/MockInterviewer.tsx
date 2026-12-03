import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Send, RotateCcw, MessageSquare, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getInterviewTurn } from "@/lib/offlineCareerGuidance";
import { CAREER_NAMES } from "@/lib/careers";
import ReactMarkdown from "react-markdown";

const CAREER_OPTIONS = CAREER_NAMES;

interface QA {
  question: string;
  answer?: string;
}

const MockInterviewer = () => {
  const [started, setStarted] = useState(false);
  const [career, setCareer] = useState("");
  const [questionNum, setQuestionNum] = useState(1);
  const [qaHistory, setQaHistory] = useState<QA[]>([]);
  const [currentResponse, setCurrentResponse] = useState("");
  const [userAnswer, setUserAnswer] = useState("");
  const [finished, setFinished] = useState(false);

  const callInterview = (qNum: number, history: QA[], interviewCareer = career) => {
    const content = getInterviewTurn(interviewCareer, qNum, history);
    setCurrentResponse(content);

    if (qNum > 5) {
      setFinished(true);
    } else {
      setQaHistory((previous) => [...previous, { question: content }]);
    }
  };

  const handleStart = (c: string) => {
    setCareer(c);
    setStarted(true);
    setQuestionNum(1);
    setQaHistory([]);
    setFinished(false);
    callInterview(1, [], c);
  };

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) return;
    const updatedHistory = [...qaHistory];
    updatedHistory[updatedHistory.length - 1] = {
      ...updatedHistory[updatedHistory.length - 1],
      answer: userAnswer,
    };
    setQaHistory(updatedHistory);
    setUserAnswer("");
    const nextQ = questionNum + 1;
    setQuestionNum(nextQ);
    callInterview(nextQ, updatedHistory);
  };

  const handleReset = () => {
    setStarted(false);
    setCareer("");
    setQuestionNum(1);
    setQaHistory([]);
    setCurrentResponse("");
    setUserAnswer("");
    setFinished(false);
  };

  // On the final report, every answered question is history; otherwise the
  // newest entry is the current question already shown above.
  const previousQa = finished ? qaHistory : qaHistory.slice(0, -1);

  return (
    <section id="interviewer" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <Mic className="inline w-8 h-8 text-emerald mr-2" />
            Practice Interview
          </h2>
          <p className="text-muted-foreground">
            Practise with role-specific questions and a simple offline answer checklist. Nothing is sent to a server.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-champagne border-champagne rounded-xl p-8"
            >
              <h3 className="font-semibold text-lg mb-4 text-center">Choose a field to practise for</h3>
              <p className="mb-4 text-center text-xs text-muted-foreground">
                Practice only — this is a safe space to try answers, not a real interview.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {CAREER_OPTIONS.map((c) => (
                  <button
                    key={c}
                    onClick={() => handleStart(c)}
                    className="p-4 rounded-lg border border-champagne hover:border-emerald hover:bg-emerald/5 bg-champagne transition-all text-left font-medium"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="interview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="glass rounded-lg px-4 py-2 text-sm">
                  <span className="text-muted-foreground">Interview: </span>
                  <span className="font-semibold text-emerald">{career}</span>
                </div>
                <div className="flex items-center gap-3">
                  {!finished && (
                    <span className="font-mono text-xs text-muted-foreground">
                      Q{Math.min(questionNum, 5)} / 5
                    </span>
                  )}
                  <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
                    <RotateCcw className="w-4 h-4 mr-1" /> Reset
                  </Button>
                </div>
              </div>

              {/* Chat area */}
              <div className="bg-champagne border-champagne rounded-xl p-6 min-h-[300px]">
                <div className="space-y-6">
                    {previousQa.length > 0 && (
                      <details className="rounded-lg border border-champagne bg-champagne/20 p-3">
                        <summary className="cursor-pointer text-xs font-mono text-muted-foreground">
                          Previous questions ({previousQa.length})
                        </summary>
                        <div className="mt-3 space-y-4">
                          {previousQa.map((qa, i) => (
                            <div key={i} className="space-y-1">
                              <p className="text-xs font-semibold text-emerald">Q{i + 1}</p>
                              <div className="prose prose-sm prose-invert max-w-none text-sm">
                                <ReactMarkdown
                                  allowedElements={["p", "h1", "h2", "h3", "h4", "strong", "em", "ul", "ol", "li", "code", "pre", "blockquote", "br", "hr"]}
                                >
                                  {qa.question}
                                </ReactMarkdown>
                              </div>
                              {qa.answer && (
                                <p className="text-xs text-muted-foreground">
                                  <span className="font-semibold text-deep/80">Your answer:</span> {qa.answer}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </details>
                    )}

                    {/* Offline practice response */}
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-emerald" />
                      </div>
                      <div className="prose prose-sm prose-invert max-w-none flex-1">
                        <ReactMarkdown
                          allowedElements={["p", "h1", "h2", "h3", "h4", "strong", "em", "ul", "ol", "li", "code", "pre", "blockquote", "br", "hr"]}
                        >
                          {currentResponse}
                        </ReactMarkdown>
                      </div>
                    </div>

                    {/* Answer input */}
                    {!finished && currentResponse && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-3"
                      >
                        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <User className="w-4 h-4 text-deep" />
                        </div>
                        <div className="flex-1 space-y-3">
                          <Textarea
                            placeholder="Type your answer here..."
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            rows={4}
                            className="bg-champagne/30 border-champagne focus:border-emerald resize-none"
                          />
                          <div className="flex justify-end">
                            <Button
                              onClick={handleSubmitAnswer}
                              disabled={!userAnswer.trim()}
                              className="bg-gradient-emerald-to-gold text-ivory font-semibold"
                            >
                              <Send className="w-4 h-4 mr-2" />
                              Submit Answer
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {finished && (
                      <div className="text-center pt-4">
                        <Button onClick={handleReset} className="bg-gradient-emerald-to-gold text-ivory font-semibold">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Start New Interview
                        </Button>
                      </div>
                    )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MockInterviewer;
