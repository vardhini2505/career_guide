import { motion } from "framer-motion";
import { type SkillScore } from "./SkillAssessment";

interface SkillRadarProps {
  scores: SkillScore[];
}

const SkillRadar = ({ scores }: SkillRadarProps) => {
  const cx = 150;
  const cy = 150;
  const radius = 120;
  const n = scores.length;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    const r = (value / 100) * radius;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const polygon = scores
    .map((s, i) => {
      const p = getPoint(i, s.score);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  const gridLevels = [25, 50, 75, 100];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center"
    >
      <h3 className="text-xl font-bold mb-4">Your Skill DNA</h3>
      <svg width="300" height="300" viewBox="0 0 300 300">
        {/* Grid rings */}
        {gridLevels.map((level) => (
          <polygon
            key={level}
            points={Array.from({ length: n }, (_, i) => {
              const p = getPoint(i, level);
              return `${p.x},${p.y}`;
            }).join(" ")}
            fill="none"
            stroke="hsl(var(--champagne) / 0.3)"
            strokeWidth="1"
          />
        ))}
        {/* Axis lines */}
        {scores.map((_, i) => {
          const p = getPoint(i, 100);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="hsl(var(--champagne) / 0.2)" strokeWidth="1" />;
        })}
        {/* Data polygon */}
        <motion.polygon
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          points={polygon}
          fill="hsl(var(--emerald) / 0.2)"
          stroke="hsl(var(--emerald))"
          strokeWidth="2"
        />
        {/* Data points */}
        {scores.map((s, i) => {
          const p = getPoint(i, s.score);
          return (
            <motion.circle
              key={i}
              initial={{ r: 0 }}
              animate={{ r: 4 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              cx={p.x}
              cy={p.y}
              fill="hsl(var(--emerald))"
            />
          );
        })}
        {/* Labels */}
        {scores.map((s, i) => {
          const p = getPoint(i, 115);
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="hsl(var(--deep))"
              className="text-[10px] font-mono"
            >
              {s.category}
            </text>
          );
        })}
      </svg>

      {/* Score list */}
      <div className="grid grid-cols-2 gap-3 mt-4 w-full max-w-xs">
        {scores.map((s) => (
          <div key={s.category} className="flex items-center justify-between px-3 py-2 rounded-lg bg-champagne/40 border-champagne">
            <span className="text-deep text-xs">{s.category}</span>
            <span className="text-sm font-mono font-bold text-emerald">{s.score}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillRadar;
