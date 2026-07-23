import { motion } from "framer-motion";
import { Route as Youtube, Sparkles, Circle as CircleHelp, Languages, FileText, Bookmark } from "lucide-react";

const stats = [
  { label: "Imported Videos", value: "12", icon: Youtube },
  { label: "AI Summaries", value: "28", icon: Sparkles },
  { label: "Quizzes Taken", value: "15", icon: CircleHelp },
  { label: "Translations", value: "9", icon: Languages },
];

const recent = [
  { title: "Neural Networks Explained", channel: "3Blue1Brown", time: "2 hours ago", type: "Summary" },
  { title: "Introduction to Dynamic Programming", channel: "MIT OpenCourseWare", time: "5 hours ago", type: "Quiz" },
  { title: "How Transformers Work", channel: "Andrej Karpathy", time: "1 day ago", type: "Translation" },
  { title: "PostgreSQL Tutorial for Beginners", channel: "FreeCodeCamp", time: "2 days ago", type: "Transcript" },
];

const typeColors = {
  Summary: "text-secondary bg-secondary/10",
  Quiz: "text-warning bg-warning/10",
  Translation: "text-accent bg-accent/10",
  Transcript: "text-primary bg-primary/10",
};

export default function DemoDashboard() {
  return (
    <div>
      <div className="mb-5">
        <h3 className="text-lg font-bold">Welcome back, Learner</h3>
        <p className="text-sm text-foreground/40">Here's your learning overview</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="glass-light rounded-xl p-4"
          >
            <stat.icon className="h-5 w-5 text-primary" />
            <div className="mt-2 text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-foreground/40">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">Recent Activity</span>
        </div>
        <div className="space-y-2">
          {recent.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center gap-3 rounded-xl bg-surface-2/40 p-3 transition-colors hover:bg-surface-2/60"
            >
              <div className="h-10 w-14 rounded-lg bg-gradient-accent opacity-25" />
              <div className="flex-1">
                <div className="text-sm font-medium">{item.title}</div>
                <div className="text-xs text-foreground/40">{item.channel} · {item.time}</div>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[item.type]}`}>
                {item.type}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
