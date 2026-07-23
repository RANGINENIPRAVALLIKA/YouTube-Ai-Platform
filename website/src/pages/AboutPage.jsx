import { useEffect } from "react";
import { motion } from "framer-motion";
import { Target, CircleCheck as CheckCircle2, TriangleAlert as AlertTriangle, Lightbulb, Layers, Rocket, BookOpen, Quote } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import GradientOrbs from "../components/effects/GradientOrbs.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { about } from "../data/about.js";
import { siteConfig } from "../config/site.config.js";

const sections = [
  { id: "problem", icon: Target, title: "Problem Statement", content: about.problem },
  { id: "objectives", icon: Target, title: "Objectives", list: about.objectives },
  { id: "challenges", icon: AlertTriangle, title: "Challenges", list: about.challenges },
  { id: "solutions", icon: Lightbulb, title: "Solutions", list: about.solutions },
  { id: "architecture", icon: Layers, title: "Architecture", content: about.architecture },
  { id: "future", icon: Rocket, title: "Future Enhancements", list: about.future },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = "About — YouTube AI Platform";
  }, []);

  return (
    <div className="relative pt-28">
      <GradientOrbs />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About"
            title="The story behind the platform"
            subtitle="A B.Tech AI & ML project that turned a simple question into a full-stack AI-powered learning platform."
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-10 max-w-3xl"
          >
            <div className="glass-strong rounded-2xl p-8">
              <Quote className="h-8 w-8 text-primary/30" />
              <p className="mt-4 text-lg leading-relaxed text-foreground/70">{about.story}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-accent text-sm font-bold text-white">
                  RP
                </div>
                <div>
                  <div className="text-sm font-semibold">{siteConfig.developer}</div>
                  <div className="text-xs text-foreground/40">B.Tech AI & ML · {siteConfig.university}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                id={section.id}
                className="scroll-mt-24"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent/10 ring-1 ring-primary/20">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold">{section.title}</h2>
                </div>

                {section.content && (
                  <p className="glass rounded-2xl p-5 text-sm leading-relaxed text-foreground/60">
                    {section.content}
                  </p>
                )}

                {section.list && (
                  <div className="space-y-2.5">
                    {section.list.map((item, j) => (
                      <div key={j} className="glass flex items-start gap-3 rounded-xl p-4">
                        <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-success/15">
                          <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                        </div>
                        <span className="text-sm leading-relaxed text-foreground/60">{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
