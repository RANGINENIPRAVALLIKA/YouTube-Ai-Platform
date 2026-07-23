import { motion } from "framer-motion";
import { Route as Youtube, FileText, Sparkles, Circle as CircleHelp } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";

const steps = [
  {
    icon: Youtube,
    title: "Import a YouTube Video",
    description: "Paste any YouTube URL. The platform fetches video metadata and stores it in your personal library.",
  },
  {
    icon: FileText,
    title: "Generate a Transcript",
    description: "Auto-extract captions from YouTube, import subtitles, or write your own. Transcripts are timestamped and fully editable.",
  },
  {
    icon: Sparkles,
    title: "AI Summarizes & Translates",
    description: "Gemini generates summaries in four formats, translates transcripts into nine languages, and powers conversational chat.",
  },
  {
    icon: CircleHelp,
    title: "Quiz Yourself & Track Progress",
    description: "AI creates quizzes from the transcript. Take quizzes, track scores, bookmark content, and monitor your learning analytics.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From video to mastery in four steps"
          subtitle="A simple, powerful workflow that turns any YouTube video into a complete learning experience."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-6 card-hover">
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent/10 ring-1 ring-primary/20">
                    <step.icon className="h-5.5 w-5.5 text-primary" />
                  </div>
                  <span className="text-3xl font-bold text-foreground/10">0{i + 1}</span>
                </div>
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-foreground/55 leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 lg:block">
                  <div className="h-px w-6 bg-gradient-to-r from-primary/40 to-transparent" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
