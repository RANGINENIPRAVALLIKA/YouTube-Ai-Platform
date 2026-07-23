import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, FileText, Languages, MessagesSquare, Circle as CircleHelp } from "lucide-react";
import Button from "../ui/Button.jsx";
import GradientText from "../ui/GradientText.jsx";
import ParticleField from "../effects/ParticleField.jsx";
import { siteConfig } from "../../config/site.config.js";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <ParticleField count={60} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-medium text-primary backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by Google Gemini AI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl text-display-2xl font-bold tracking-tight text-balance"
          >
            Turn any YouTube video into an
            <br />
            <GradientText animated>interactive learning experience</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-foreground/60 text-balance sm:text-xl"
          >
            Import videos, generate AI transcripts, summaries, quizzes, multilingual translations, and chat with an AI
            that understands the content — all in one platform built with React, Spring Boot, and Gemini.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button href={siteConfig.appRoutes.register} icon={Sparkles} className="px-6 py-3.5 text-base">
              Get Started Free
            </Button>
            <Button to="/demo" variant="secondary" icon={Play} showIcon={false} className="px-6 py-3.5 text-base">
              <Play className="h-4 w-4" />
              Try Interactive Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 w-full max-w-5xl"
          >
            <HeroDashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroDashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="gradient-border relative rounded-2xl is-active"
    >
      <div className="glass-strong overflow-hidden rounded-2xl shadow-glow-lg">
        <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-error/60" />
            <div className="h-3 w-3 rounded-full bg-warning/60" />
            <div className="h-3 w-3 rounded-full bg-success/60" />
          </div>
          <div className="ml-3 flex-1">
            <div className="mx-auto max-w-xs rounded-md bg-surface-2/60 px-3 py-1 text-center text-xs text-foreground/40">
              youtube-ai-platform.app/dashboard
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-0">
          <div className="col-span-3 hidden border-r border-border/50 p-4 lg:block">
            <div className="space-y-1">
              {[
                { icon: "LayoutDashboard", label: "Dashboard", active: true },
                { icon: "Youtube", label: "Videos" },
                { icon: "FileText", label: "Transcripts" },
                { icon: "Sparkles", label: "Summary" },
                { icon: "Languages", label: "Translation" },
                { icon: "MessagesSquare", label: "AI Chat" },
                { icon: "CircleHelp", label: "Quiz" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs ${
                    item.active ? "bg-primary/10 text-primary" : "text-foreground/40"
                  }`}
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 p-5 lg:col-span-9">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Welcome back</div>
                <div className="text-xs text-foreground/40">Your learning dashboard</div>
              </div>
              <div className="flex gap-2">
                <div className="h-7 w-20 rounded-lg bg-surface-2/60" />
                <div className="h-7 w-24 rounded-lg bg-gradient-accent opacity-80" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: "Videos", value: "12", icon: Youtube },
                { label: "Summaries", value: "28", icon: Sparkles },
                { label: "Quizzes", value: "15", icon: CircleHelp },
                { label: "Avg Score", value: "87%", icon: FileText },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="glass-light rounded-xl p-3"
                >
                  <stat.icon className="h-4 w-4 text-primary" />
                  <div className="mt-2 text-lg font-bold">{stat.value}</div>
                  <div className="text-xs text-foreground/40">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <div className="glass-light rounded-xl p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-secondary" />
                  <span className="text-xs font-semibold">Recent Summaries</span>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg bg-surface-2/40 p-2">
                      <div className="h-8 w-12 rounded bg-gradient-accent opacity-30" />
                      <div className="flex-1 space-y-1">
                        <div className="h-2 w-3/4 rounded bg-foreground/10" />
                        <div className="h-2 w-1/2 rounded bg-foreground/5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-light rounded-xl p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Languages className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold">Learning Progress</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Transcripts", pct: 75 },
                    { label: "Quizzes", pct: 60 },
                    { label: "Translations", pct: 45 },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-xs text-foreground/40">
                        <span>{bar.label}</span>
                        <span>{bar.pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-surface-2/60">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${bar.pct}%` }}
                          transition={{ duration: 1, delay: 1 + bar.pct / 100 }}
                          className="h-full rounded-full bg-gradient-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
