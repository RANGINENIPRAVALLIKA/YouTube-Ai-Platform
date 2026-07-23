import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import GradientText from "../ui/GradientText.jsx";
import { siteConfig } from "../../config/site.config.js";

export default function CTASection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-border relative overflow-hidden rounded-3xl is-active"
        >
          <div className="glass-strong relative rounded-3xl px-6 py-16 text-center sm:px-12">
            <div className="pointer-events-none absolute -top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />
            <div className="relative">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-accent shadow-glow">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-display-lg font-bold tracking-tight text-balance">
                Start learning smarter with <GradientText animated>YouTube AI</GradientText>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-foreground/55 text-balance">
                Join the platform that turns passive video watching into an active, personalized learning experience powered by AI.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={siteConfig.appRoutes.register}
                  className="btn-primary px-6 py-3.5 text-base"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={siteConfig.appRoutes.login} className="btn-secondary px-6 py-3.5 text-base">
                  Login to Dashboard
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
