import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Route as Youtube, FileText, Sparkles, MessagesSquare, Circle as CircleHelp, Languages, ChartNoAxesColumnIncreasing } from "lucide-react";
import DemoDashboard from "./DemoDashboard.jsx";
import DemoVideoImport from "./DemoVideoImport.jsx";
import DemoTranscript from "./DemoTranscript.jsx";
import DemoSummary from "./DemoSummary.jsx";
import DemoChat from "./DemoChat.jsx";
import DemoQuiz from "./DemoQuiz.jsx";
import DemoTranslation from "./DemoTranslation.jsx";
import DemoAnalytics from "./DemoAnalytics.jsx";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, component: DemoDashboard },
  { id: "import", label: "Video Import", icon: Youtube, component: DemoVideoImport },
  { id: "transcript", label: "Transcript", icon: FileText, component: DemoTranscript },
  { id: "summary", label: "AI Summary", icon: Sparkles, component: DemoSummary },
  { id: "chat", label: "AI Chat", icon: MessagesSquare, component: DemoChat },
  { id: "quiz", label: "Quiz", icon: CircleHelp, component: DemoQuiz },
  { id: "translation", label: "Translation", icon: Languages, component: DemoTranslation },
  { id: "analytics", label: "Analytics", icon: ChartNoAxesColumnIncreasing, component: DemoAnalytics },
];

export default function DemoTabs() {
  const [active, setActive] = useState("dashboard");
  const ActiveComponent = tabs.find((t) => t.id === active)?.component ?? DemoDashboard;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
              active === tab.id
                ? "bg-gradient-accent text-white shadow-glow"
                : "glass text-foreground/60 hover:text-foreground"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="glass-strong gradient-border rounded-2xl is-active min-h-[480px] overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-error/60" />
            <div className="h-3 w-3 rounded-full bg-warning/60" />
            <div className="h-3 w-3 rounded-full bg-success/60" />
          </div>
          <div className="ml-3 text-xs text-foreground/40">
            {tabs.find((t) => t.id === active)?.label} — Interactive Preview
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="p-6"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
