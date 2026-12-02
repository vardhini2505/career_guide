import { Brain, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const SECTIONS = [
  { id: "stream-test", label: "Class 10 Test" },
  { id: "roadmap", label: "Roadmap" },
  { id: "simulation", label: "Simulation" },
  { id: "interviewer", label: "Practice" },
  { id: "resume", label: "Profile" },
  { id: "skillgap", label: "Skills" },
  { id: "dashboard", label: "Trends" },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2" aria-label="CareerDNA home">
          <Brain className="w-6 h-6 text-emerald" />
          <span className="font-bold text-lg font-display text-emerald">CareerDNA</span>
        </Link>

        <div className="hidden md:flex items-center gap-5 text-sm text-deep">
          {!onHome && (
            <Link to="/" className="flex items-center gap-1 hover:text-deep transition-colors">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
          )}
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={onHome ? `#${section.id}` : `/#${section.id}`}
              className="hover:text-deep transition-colors"
            >
              {section.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
