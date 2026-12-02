import { useState, useRef, lazy, Suspense, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StreamSelector, { type StreamResult } from "@/components/StreamSelector";
import StreamResults from "@/components/StreamResults";
import DegreeGuidance from "@/components/DegreeGuidance";
import { isDegreeRouteState } from "@/data/degrees";
import SkillAssessment, { type SkillScore } from "@/components/SkillAssessment";
import CareerResults from "@/components/CareerResults";
import LearningRoadmap from "@/components/LearningRoadmap";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Button } from "@/components/ui/button";
import {
  clearFunnelProgress,
  loadFunnelProgress,
  saveFunnelProgress,
} from "@/lib/funnelProgress";

// Lazy load below-fold heavy components
const CareerSimulation = lazy(() => import("@/components/CareerSimulation"));
const MockInterviewer = lazy(() => import("@/components/MockInterviewer"));
const ResumeDoctor = lazy(() => import("@/components/ResumeDoctor"));
const SkillGapRadar = lazy(() => import("@/components/SkillGapRadar"));
const JobMarketDashboard = lazy(() => import("@/components/JobMarketDashboard"));

const SectionLoader = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  const location = useLocation();
  const degreeRouteState = useMemo(
    () => isDegreeRouteState(location.state) ? location.state : null,
    [location.state],
  );

  // Route state (coming from a degree page) is authoritative for the stream,
  // while saved progress lets a refresh resume instead of restarting.
  const persisted = useMemo(
    () => loadFunnelProgress(),
    // Only restore once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  // Starting a different degree means a fresh assessment. Re-opening the same
  // degree with saved scores resumes the previous result.
  const startsNewAssessment = Boolean(
    degreeRouteState?.selectedDegree &&
      (persisted.selectedDegree !== degreeRouteState.selectedDegree || persisted.scores === null),
  );

  // Stream selection (Class 10)
  const [streamResults, setStreamResults] = useState<StreamResult[] | null>(
    () => degreeRouteState?.streamResults ?? persisted.streamResults ?? null,
  );
  const [selectedStream, setSelectedStream] = useState<string | null>(
    () => degreeRouteState?.stream ?? persisted.stream ?? null,
  );
  const [selectedDegree, setSelectedDegree] = useState<string | null>(
    () => (degreeRouteState ? degreeRouteState.selectedDegree ?? null : persisted.selectedDegree ?? null),
  );

  // Career assessment (after degree)
  const [scores, setScores] = useState<SkillScore[] | null>(
    () => (startsNewAssessment ? null : persisted.scores ?? null),
  );
  const [selectedCareer, setSelectedCareer] = useState<string | null>(
    () => (startsNewAssessment ? null : persisted.selectedCareer ?? null),
  );

  const streamRef = useRef<HTMLDivElement>(null);
  const assessmentRef = useRef<HTMLDivElement>(null);

  const scrollToStream = () => {
    streamRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!degreeRouteState?.selectedDegree) return;
    const frame = window.requestAnimationFrame(() => {
      assessmentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [degreeRouteState?.selectedDegree]);

  // Navbar links to /#section from a degree page; retry briefly because the
  // below-fold sections are lazy loaded.
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    let attempts = 0;
    let timer: number | undefined;

    const tryScroll = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts < 10) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 100);
      }
    };

    const frame = window.requestAnimationFrame(tryScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      if (timer) window.clearTimeout(timer);
    };
  }, [location.hash]);

  // Persist the journey so a refresh keeps the student's place.
  useEffect(() => {
    saveFunnelProgress({
      stream: selectedStream,
      streamResults,
      selectedDegree,
      scores,
      selectedCareer,
    });
  }, [selectedStream, streamResults, selectedDegree, scores, selectedCareer]);

  const handleStartOver = () => {
    clearFunnelProgress();
    setStreamResults(null);
    setSelectedStream(null);
    setSelectedDegree(null);
    setScores(null);
    setSelectedCareer(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <HeroSection onStartAssessment={scrollToStream} />

      {/* Step 1: Stream Test (Class 10) */}
      <ErrorBoundary>
        <div ref={streamRef}>
          {!streamResults && !selectedStream ? (
            <StreamSelector onComplete={setStreamResults} />
          ) : streamResults ? (
            <StreamResults results={streamResults} onSelectStream={setSelectedStream} />
          ) : null}
        </div>
      </ErrorBoundary>

      {/* Step 2: Degree Guidance */}
      {selectedStream && (
        <ErrorBoundary>
          <DegreeGuidance stream={selectedStream} streamResults={streamResults} />
        </ErrorBoundary>
      )}

      {/* Step 3: Skills & Interests Check (for career ideas) */}
      {selectedDegree && (
        <ErrorBoundary>
          <div id="assessment" ref={assessmentRef}>
            {!scores ? (
              <SkillAssessment stream={selectedStream} onComplete={setScores} />
            ) : (
              <CareerResults scores={scores} degreeName={selectedDegree} onSelectCareer={setSelectedCareer} />
            )}
          </div>
        </ErrorBoundary>
      )}

      {/* Step 4: Class 10 → Career Roadmap */}
      <ErrorBoundary>
        {selectedCareer ? (
          <LearningRoadmap career={selectedCareer} />
        ) : (
          <section id="roadmap-placeholder" className="py-20">
            <div className="container mx-auto max-w-3xl px-6 text-center">
              <h2 className="mb-3 text-3xl font-bold md:text-4xl">Class 10 → Career Roadmap</h2>
              <p className="text-deep/60">
                Your roadmap will appear here. Start with the Class 10 stream test above, then complete the skills &
                interests check to unlock a career path.
              </p>
            </div>
          </section>
        )}
      </ErrorBoundary>

      {/* Additional modules — lazy loaded */}
      <Suspense fallback={<SectionLoader />}>
        <ErrorBoundary>
          <div id="simulation">
            <CareerSimulation />
          </div>
        </ErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ErrorBoundary>
          <MockInterviewer />
        </ErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ErrorBoundary>
          <ResumeDoctor />
        </ErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ErrorBoundary>
          <SkillGapRadar />
        </ErrorBoundary>
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ErrorBoundary>
          <div id="dashboard">
            <JobMarketDashboard />
          </div>
        </ErrorBoundary>
      </Suspense>

      <footer className="border-t border-champagne py-10">
        <div className="container mx-auto flex flex-col items-center gap-4 px-6 text-center">
          <p className="text-sm text-deep/60 font-mono">
            CareerDNA — Class 10 to Dream Career · A school career-guidance project
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-deep/60">
            Guidance only. Streams, degrees, salaries and job trends are indicative — confirm important decisions with
            your teachers, parents and official sources.
          </p>
          <Button variant="ghost" size="sm" onClick={handleStartOver} className="text-deep/60">
            <RotateCcw className="h-3.5 w-3.5" /> Start over
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Index;
