import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import GradientOrbs from "../components/effects/GradientOrbs.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { features } from "../data/features.js";
import { siteConfig } from "../config/site.config.js";

export default function FeaturesPage() {
  useEffect(() => {
    document.title = "Features — YouTube AI Platform";
  }, []);

  return (
    <div className="relative pt-28">
      <GradientOrbs />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Features"
            title="Twelve features. One learning platform."
            subtitle="Every feature is built into the platform and powered by Google Gemini AI, Spring Boot, and React. No fillers — just real, working capabilities."
          />
        </div>
      </section>

      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {features.map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className="glass gradient-border rounded-2xl p-7"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-accent/10 ring-1 ring-primary/20">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>

                <div className="mb-2 flex items-center gap-3">
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <span className="rounded-full bg-surface-2/60 px-2.5 py-0.5 text-xs text-foreground/40">
                    {feature.short}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-foreground/55">{feature.description}</p>

                <div className="mt-5 space-y-2">
                  {feature.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-4.5 w-4.5 flex-shrink-0 items-center justify-center rounded-full bg-success/15">
                        <Check className="h-3 w-3 text-success" />
                      </div>
                      <span className="text-sm text-foreground/60">{benefit}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={siteConfig.appRoutes[feature.appRoute]}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                  Try {feature.title}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
