import { describe, expect, it, beforeAll } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import App from "@/App";
import DegreeDetail from "@/pages/DegreeDetail";
import NotFound from "@/pages/NotFound";
import { DEGREE_CATALOG } from "@/data/degrees";
import { FUNNEL_STORAGE_KEY, saveFunnelProgress } from "@/lib/funnelProgress";

beforeAll(() => {
  if (typeof window.IntersectionObserver === "undefined") {
    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [];
      disconnect() {}
      observe() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
      unobserve() {}
    }
    window.IntersectionObserver = MockIntersectionObserver;
  }

  if (typeof window.ResizeObserver === "undefined") {
    class MockResizeObserver implements ResizeObserver {
      disconnect() {}
      observe() {}
      unobserve() {}
    }
    window.ResizeObserver = MockResizeObserver;
  }
});

describe("App runtime rendering", () => {
  it("renders the home page hero, stream test, and all lazy sections without crashing", async () => {
    render(<App />);

    expect(screen.getByText(/Your Future,/i)).toBeInTheDocument();
    expect(screen.getByText(/Explore Your Future/i)).toBeInTheDocument();
    expect(screen.getByText(/Start with your Class 10 stream test/i)).toBeInTheDocument();

    await waitFor(
      () => {
        expect(screen.getByText(/Class 10 → Career Roadmap/i)).toBeInTheDocument();
        expect(screen.getByText(/Future Path Simulator/i)).toBeInTheDocument();
        expect(screen.getByText(/Practice Interview/i)).toBeInTheDocument();
        expect(screen.getByText(/Offline Profile Guide/i)).toBeInTheDocument();
        expect(screen.getByText(/Skill Gap Explorer/i)).toBeInTheDocument();
        expect(screen.getByText(/Career & Skill Trends/i)).toBeInTheDocument();
      },
      { timeout: 10000 },
    );

    expect(screen.queryByText(/Something went wrong/i)).not.toBeInTheDocument();
  }, 15000);

  it("renders a degree detail page for a valid catalog slug", () => {
    const firstDegree = DEGREE_CATALOG[0];
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <MemoryRouter initialEntries={[`/degrees/${firstDegree.slug}`]}>
            <Routes>
              <Route path="/degrees/:degreeSlug" element={<DegreeDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MemoryRouter>
        </TooltipProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByRole("heading", { name: firstDegree.name })).toBeInTheDocument();
    expect(screen.queryByText(/Something went wrong/i)).not.toBeInTheDocument();
  });

  it("renders a friendly fallback for an unknown degree slug", () => {
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <MemoryRouter initialEntries={["/degrees/does-not-exist"]}>
            <Routes>
              <Route path="/degrees/:degreeSlug" element={<DegreeDetail />} />
            </Routes>
          </MemoryRouter>
        </TooltipProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByText(/Degree not found/i)).toBeInTheDocument();
  });

  it("does not restore old localStorage progress on load or refresh", () => {
    saveFunnelProgress({
      stream: "Commerce",
      streamResults: [
        { stream: "Commerce", score: 85, emoji: "📊", description: "Accounts, Business, Economics" },
      ],
      selectedDegree: "BBA",
      scores: [{ category: "Leadership", score: 75 }],
      selectedCareer: "Product Manager",
    });

    render(<App />);

    expect(window.localStorage.getItem(FUNNEL_STORAGE_KEY)).toBeNull();
    expect(screen.queryByText(/Degrees to Explore After Class 12/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Class 10 Stream Finder/i)).toBeInTheDocument();
  });
});
