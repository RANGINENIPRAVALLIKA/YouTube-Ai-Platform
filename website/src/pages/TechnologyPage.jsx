import { useEffect } from "react";
import { motion } from "framer-motion";
import { Monitor, Server, Database, Lock, Brain, Cloud, Route as Youtube, ArrowRight } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import GradientOrbs from "../components/effects/GradientOrbs.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { techStack, apiEndpoints } from "../data/techStack.js";
import { siteConfig } from "../config/site.config.js";

const layerIcons = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  authentication: Lock,
  ai: Brain,
  external: Youtube,
  deployment: Cloud,
};

const methodColors = {
  GET: "text-success bg-success/10",
  POST: "text-primary bg-primary/10",
  PUT: "text-warning bg-warning/10",
  DELETE: "text-error bg-error/10",
};

export default function TechnologyPage() {
  useEffect(() => {
    document.title = "Technology — YouTube AI Platform";
  }, []);

  const layers = Object.entries(techStack);

  return (
    <div className="relative pt-28">
      <GradientOrbs />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Architecture"
            title="Built on a modern, production-grade stack"
            subtitle="A three-tier architecture with React on the frontend, Spring Boot on the backend, PostgreSQL for persistence, and Google Gemini for AI — all containerized with Docker."
          />
        </div>
      </section>

      <ArchitectureDiagram />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {layers.map(([key, layer], i) => {
              const Icon = layerIcons[key] ?? Server;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                  className="glass rounded-2xl p-6 card-hover"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent/10 ring-1 ring-primary/20">
                      <Icon className="h-5.5 w-5.5 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold">{layer.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/55">{layer.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {layer.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className="rounded-lg bg-surface-2/50 px-2.5 py-1 text-xs text-foreground/60"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="REST API"
            title="40+ authenticated endpoints"
            subtitle="Every feature is backed by a RESTful Spring Boot API with JWT authentication, pagination, and OpenAPI documentation."
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-10 glass-strong rounded-2xl overflow-hidden"
          >
            <div className="max-h-[500px] overflow-y-auto">
              {apiEndpoints.map((ep, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 border-b border-border/30 px-4 py-2.5 transition-colors last:border-0 hover:bg-surface-2/30"
                >
                  <span className={`w-16 flex-shrink-0 rounded-md px-2 py-0.5 text-center text-xs font-bold ${methodColors[ep.method]}`}>
                    {ep.method}
                  </span>
                  <code className="flex-1 text-sm text-foreground/70">{ep.path}</code>
                  <span className="hidden text-xs text-foreground/40 sm:block">{ep.description}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <p className="mt-4 text-center text-sm text-foreground/40">
            Full interactive API documentation available at{" "}
            <code className="text-primary">/swagger-ui.html</code> when running the backend
          </p>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

function ArchitectureDiagram() {
  const flow = [
    { label: "React Frontend", sub: "Vite · Tailwind · Axios", icon: Monitor, color: "primary" },
    { label: "Spring Boot API", sub: "Java 21 · REST · JWT", icon: Server, color: "secondary" },
    { label: "PostgreSQL", sub: "Hibernate · HikariCP", icon: Database, color: "accent" },
  ];

  const external = [
    { label: "Google Gemini", sub: "AI generation", icon: Brain, color: "secondary" },
    { label: "YouTube API", sub: "Metadata · Captions", icon: Youtube, color: "primary" },
  ];

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-2xl p-8"
        >
          <h3 className="mb-8 text-center text-lg font-bold">System Architecture</h3>

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-0">
              {flow.map((node, i) => (
                <div key={node.label} className="flex items-center gap-4 lg:gap-0">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="glass-light flex w-44 flex-col items-center gap-2 rounded-xl p-5 text-center"
                  >
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${node.color}/15 ring-1 ring-${node.color}/30`}>
                      <node.icon className={`h-6 w-6 text-${node.color}`} />
                    </div>
                    <div className="text-sm font-semibold">{node.label}</div>
                    <div className="text-xs text-foreground/40">{node.sub}</div>
                  </motion.div>
                  {i < flow.length - 1 && (
                    <ArrowRight className="mx-2 h-5 w-5 text-foreground/30 lg:rotate-0 rotate-90" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-foreground/30">
              <div className="h-8 w-px bg-border" />
              <span className="text-xs">External Services</span>
              <div className="h-8 w-px bg-border" />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              {external.map((node, i) => (
                <motion.div
                  key={node.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  className="glass-light flex w-44 flex-col items-center gap-2 rounded-xl p-5 text-center"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${node.color}/15 ring-1 ring-${node.color}/30`}>
                    <node.icon className={`h-6 w-6 text-${node.color}`} />
                  </div>
                  <div className="text-sm font-semibold">{node.label}</div>
                  <div className="text-xs text-foreground/40">{node.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
