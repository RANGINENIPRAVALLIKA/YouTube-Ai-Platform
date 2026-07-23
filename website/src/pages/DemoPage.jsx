import { useEffect } from "react";
import { motion } from "framer-motion";
import { Monitor, ArrowRight } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import GradientOrbs from "../components/effects/GradientOrbs.jsx";
import DemoTabs from "../components/demo/DemoTabs.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { siteConfig } from "../config/site.config.js";

export default function DemoPage() {
  useEffect(() => {
    document.title = "Interactive Demo — YouTube AI Platform";
  }, []);

  return (
    <div className="relative pt-28">
      <GradientOrbs />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Interactive Demo"
            title="Try the platform, right here"
            subtitle="Explore realistic previews of the dashboard, video import, transcripts, AI summaries, chat, quizzes, translations, and analytics — all powered by mock data that mirrors the real application."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-foreground/40"
          >
            <Monitor className="h-4 w-4" />
            This is an interactive preview. The real app requires authentication and a Gemini API key.
          </motion.div>
        </div>
      </section>

      <section className="relative py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DemoTabs />
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold">Ready for the real thing?</h3>
            <p className="mt-3 text-foreground/55">
              Create a free account to access all features with your own videos, real AI generation, and persistent storage.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={siteConfig.appRoutes.register} className="btn-primary">
                Create Free Account
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={siteConfig.appRoutes.login} className="btn-secondary">
                Login
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
