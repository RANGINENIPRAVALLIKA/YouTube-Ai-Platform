import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import { features } from "../../data/features.js";
import { siteConfig } from "../../config/site.config.js";

export default function FeatureHighlights() {
  const highlights = features.slice(0, 6);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to learn from video"
          subtitle="Twelve AI-powered features that transform passive watching into active, interactive learning."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((feature, i) => (
            <GlassCard key={feature.id} delay={i * 0.08} className="group p-6">
              <Link to="/features" className="block">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-accent/10 ring-1 ring-primary/20 transition-all duration-300 group-hover:bg-gradient-accent group-hover:shadow-glow">
                  <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-foreground/55 leading-relaxed">{feature.description}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </GlassCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link
            to="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
          >
            View all 12 features
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
