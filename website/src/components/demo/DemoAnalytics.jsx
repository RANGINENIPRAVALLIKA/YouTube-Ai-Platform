import { motion } from "framer-motion";
import { TrendingUp, Award, Target, Clock } from "lucide-react";

const weeklyData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 62 },
  { day: "Wed", value: 38 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 90 },
  { day: "Sun", value: 72 },
];

const cards = [
  { label: "Total Study Time", value: "24.5h", change: "+12%", icon: Clock, color: "primary" },
  { label: "Avg Quiz Score", value: "87%", change: "+5%", icon: Award, color: "secondary" },
  { label: "Videos Completed", value: "12", change: "+3", icon: Target, color: "accent" },
  { label: "Learning Streak", value: "7 days", change: "Active", icon: TrendingUp, color: "success" },
];

export default function DemoAnalytics() {
  const maxValue = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div>
      <h3 className="text-lg font-bold">Learning Analytics</h3>
      <p className="mt-1 text-sm text-foreground/40">Track your progress, quiz scores, and study habits</p>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-light rounded-xl p-4"
          >
            <card.icon className={`h-5 w-5 text-${card.color}`} />
            <div className="mt-2 text-xl font-bold">{card.value}</div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-foreground/40">{card.label}</span>
              <span className={`text-xs font-medium text-${card.color}`}>{card.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 glass-light rounded-xl p-5">
        <div className="mb-4">
          <span className="text-sm font-semibold">Weekly Learning Activity</span>
          <span className="ml-2 text-xs text-foreground/40">Minutes studied per day</span>
        </div>
        <div className="flex items-end justify-between gap-2" style={{ height: "160px" }}>
          {weeklyData.map((d, i) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / maxValue) * 100}%` }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full rounded-t-lg bg-gradient-to-t from-primary/40 to-primary"
                style={{ minHeight: "4px" }}
              />
              <span className="text-xs text-foreground/40">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <div className="glass-light rounded-xl p-5">
          <span className="text-sm font-semibold">Quiz Performance</span>
          <div className="mt-3 space-y-2.5">
            {[
              { topic: "Neural Networks", score: 92 },
              { topic: "Dynamic Programming", score: 78 },
              { topic: "Transformers", score: 85 },
              { topic: "PostgreSQL", score: 88 },
            ].map((quiz) => (
              <div key={quiz.topic}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-foreground/50">{quiz.topic}</span>
                  <span className="font-medium text-primary">{quiz.score}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${quiz.score}%` }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-light rounded-xl p-5">
          <span className="text-sm font-semibold">Learning Breakdown</span>
          <div className="mt-4 flex items-center justify-center">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <motion.circle
                  initial={{ strokeDashoffset: 251 }}
                  animate={{ strokeDashoffset: 251 - (251 * 0.35) }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--color-primary))" strokeWidth="10"
                  strokeDasharray="251" strokeLinecap="round"
                />
                <motion.circle
                  initial={{ strokeDashoffset: 251 }}
                  animate={{ strokeDashoffset: 251 - (251 * 0.25) }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--color-secondary))" strokeWidth="10"
                  strokeDasharray="251" strokeDashoffset={251 - 251 * 0.25} strokeLinecap="round"
                  style={{ strokeDashoffset: 251 * 0.75 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold">100%</span>
                <span className="text-xs text-foreground/40">Total</span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary" />Videos 35%</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-secondary" />Quizzes 25%</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent" />Notes 40%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
