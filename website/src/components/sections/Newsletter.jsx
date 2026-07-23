import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CircleCheck as CheckCircle2 } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import { siteConfig } from "../../config/site.config.js";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Stay Updated"
          title="Get the latest updates"
          subtitle="Be the first to know about new features, improvements, and AI enhancements to the platform."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          {submitted ? (
            <div className="glass flex items-center justify-center gap-3 rounded-2xl p-8 text-center">
              <CheckCircle2 className="h-6 w-6 text-success" />
              <p className="text-sm font-medium text-foreground/70">
                Thanks for subscribing! We'll keep you posted.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass flex flex-col gap-3 rounded-2xl p-6 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-foreground/30" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-background/60 py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-foreground/30 focus:border-primary/60 focus:ring-4 focus:ring-primary/15"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-4 text-center text-xs text-foreground/30">
            No spam. Unsubscribe at any time. Built by {siteConfig.developer}.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
