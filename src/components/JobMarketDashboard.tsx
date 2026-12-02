import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, MapPin, IndianRupee } from "lucide-react";

const demandData = [
  { name: "AI/ML", value: 92, color: "hsl(174, 72%, 50%)" },
  { name: "Cloud", value: 88, color: "hsl(265, 70%, 60%)" },
  { name: "Cyber", value: 85, color: "hsl(38, 92%, 55%)" },
  { name: "Data Sci", value: 82, color: "hsl(160, 72%, 45%)" },
  { name: "Full Stack", value: 78, color: "hsl(174, 72%, 50%)" },
  { name: "DevOps", value: 75, color: "hsl(265, 70%, 60%)" },
  { name: "UX/UI", value: 68, color: "hsl(38, 92%, 55%)" },
];

const cityData = [
  { city: "Bangalore", topSkill: "AI / ML", openings: "45K+" },
  { city: "Hyderabad", topSkill: "Cloud Computing", openings: "32K+" },
  { city: "Pune", topSkill: "Data Science", openings: "28K+" },
  { city: "Delhi NCR", topSkill: "Full Stack Dev", openings: "38K+" },
  { city: "Chennai", topSkill: "Cybersecurity", openings: "22K+" },
];

const JobMarketDashboard = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <TrendingUp className="inline w-8 h-8 text-emerald mr-2" />
            Career & Skill Trends
          </h2>
          <p className="text-muted-foreground">
            An indicative snapshot of skills in demand and hiring hubs — what to explore while you're still in school.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Demand Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-xl p-6"
          >
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-primary" />
              Skill Demand Index 2026
            </h3>
            <p className="text-xs text-muted-foreground mb-6 font-mono">Relative demand score out of 100</p>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={demandData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: "hsl(210,40%,96%)", fontSize: 12 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip
                  contentStyle={{ background: "hsl(222,47%,9%)", border: "1px solid hsl(222,30%,20%)", borderRadius: 8, color: "hsl(210,40%,96%)" }}
                  cursor={{ fill: "hsl(222,30%,14%)" }}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
                  {demandData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* City Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-xl p-6"
          >
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" />
              Top Cities for Tech Careers
            </h3>
            <p className="text-xs text-muted-foreground mb-6 font-mono">Indicative openings by city</p>

            <div className="space-y-3">
              {cityData.map((city, i) => (
                <motion.div
                  key={city.city}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">{city.city}</p>
                      <p className="text-xs text-muted-foreground">{city.topSkill}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-primary">{city.openings}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          Figures are an illustrative 2026 snapshot for exploration, not live job listings or salary guarantees.
          Ask your teachers and career counsellors for local, up-to-date information.
        </p>
      </div>
    </section>
  );
};

export default JobMarketDashboard;
