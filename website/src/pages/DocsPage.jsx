import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  Server,
  Monitor,
  Key,
  Container,
  FolderTree,
  Rocket,
  Terminal,
  Copy,
  Check,
} from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import GradientOrbs from "../components/effects/GradientOrbs.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { docs } from "../data/docs.js";

const sections = [
  { id: "prerequisites", label: "Prerequisites", icon: Package },
  { id: "backend", label: "Backend Setup", icon: Server },
  { id: "frontend", label: "Frontend Setup", icon: Monitor },
  { id: "env", label: "Environment Variables", icon: Key },
  { id: "docker", label: "Docker", icon: Container },
  { id: "structure", label: "Folder Structure", icon: FolderTree },
  { id: "deployment", label: "Deployment", icon: Rocket },
];

export default function DocsPage() {
  useEffect(() => {
    document.title = "Documentation — YouTube AI Platform";
  }, []);

  return (
    <div className="relative pt-28">
      <GradientOrbs />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Documentation"
            title="Get up and running in minutes"
            subtitle="Everything you need to set up, run, and deploy the YouTube AI Platform — sourced directly from the repository."
          />
        </div>
      </section>

      <section className="relative pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
            <aside className="lg:sticky lg:top-24 lg:h-fit">
              <nav className="glass rounded-2xl p-4">
                <div className="mb-3 text-xs font-semibold text-foreground/40">On this page</div>
                <ul className="space-y-1">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/55 transition-colors hover:bg-surface-2/40 hover:text-foreground"
                      >
                        <s.icon className="h-4 w-4" />
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="space-y-12">
              <PrerequisitesSection />
              <BackendSection />
              <FrontendSection />
              <EnvSection />
              <DockerSection />
              <StructureSection />
              <DeploymentSection />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="rounded-lg p-1.5 text-foreground/30 transition-colors hover:text-foreground">
      {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

function CodeBlock({ items }) {
  return (
    <div className="glass-strong rounded-xl overflow-hidden">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 border-b border-border/30 px-4 py-2.5 last:border-0">
          <Terminal className="h-3.5 w-3.5 flex-shrink-0 text-primary/50" />
          <code className="flex-1 text-sm text-foreground/70">{item.cmd}</code>
          <span className="hidden text-xs text-foreground/30 sm:block">{item.desc}</span>
          <CopyButton text={item.cmd} />
        </div>
      ))}
    </div>
  );
}

function Section({ id, icon: Icon, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      id={id}
      className="scroll-mt-24"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-accent/10 ring-1 ring-primary/20">
          <Icon className="h-4.5 w-4.5 text-primary" />
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
}

function PrerequisitesSection() {
  return (
    <Section id="prerequisites" icon={Package} title="Prerequisites">
      <p className="mb-4 text-sm text-foreground/55">
        Ensure you have the following installed before setting up the project:
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {docs.prerequisites.map((p) => (
          <div key={p.name} className="glass-light rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{p.name}</span>
              <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs text-primary">{p.version}</span>
            </div>
            <p className="mt-1 text-xs text-foreground/40">{p.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function BackendSection() {
  return (
    <Section id="backend" icon={Server} title="Backend Setup">
      <p className="mb-4 text-sm text-foreground/55">
        The backend is a Spring Boot 3.5 application built with Maven. It runs on port 8080 by default.
      </p>
      <CodeBlock items={docs.commands.backend} />
    </Section>
  );
}

function FrontendSection() {
  return (
    <Section id="frontend" icon={Monitor} title="Frontend Setup">
      <p className="mb-4 text-sm text-foreground/55">
        The frontend is a React 19 + Vite application. It runs on port 5173 in development mode.
      </p>
      <CodeBlock items={docs.commands.frontend} />
    </Section>
  );
}

function EnvSection() {
  return (
    <Section id="env" icon={Key} title="Environment Variables">
      <p className="mb-4 text-sm text-foreground/55">
        Configure these environment variables for the backend. Required variables must be set for the application to start.
      </p>
      <div className="glass-strong overflow-hidden rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border/50 text-xs text-foreground/40">
                <th className="px-4 py-3 font-medium">Variable</th>
                <th className="px-4 py-3 font-medium">Required</th>
                <th className="px-4 py-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {docs.envVars.map((v) => (
                <tr key={v.key} className="border-b border-border/30 last:border-0">
                  <td className="px-4 py-3">
                    <code className="text-primary">{v.key}</code>
                  </td>
                  <td className="px-4 py-3">
                    {v.required ? (
                      <span className="rounded-md bg-error/10 px-2 py-0.5 text-xs text-error">Required</span>
                    ) : (
                      <span className="rounded-md bg-surface-2/60 px-2 py-0.5 text-xs text-foreground/40">Optional</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-foreground/55">{v.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}

function DockerSection() {
  return (
    <Section id="docker" icon={Docker} title="Docker & Docker Compose">
      <p className="mb-4 text-sm text-foreground/55">
        The entire platform can be run with a single Docker Compose command. The frontend is served via Nginx on port 80, and the backend runs on port 8080.
      </p>
      <CodeBlock items={docs.commands.docker} />
      <div className="mt-4 glass-light rounded-xl p-4">
        <p className="text-sm text-foreground/55">
          After starting, access the application at{" "}
          <code className="text-primary">http://localhost</code> and the API at{" "}
          <code className="text-primary">http://localhost:8080</code>. Swagger docs are at{" "}
          <code className="text-primary">/swagger-ui.html</code>.
        </p>
      </div>
    </Section>
  );
}

function StructureSection() {
  return (
    <Section id="structure" icon={FolderTree} title="Folder Structure">
      <p className="mb-4 text-sm text-foreground/55">
        The project follows a domain-driven modular structure with clean separation between frontend and backend.
      </p>
      <div className="glass-strong rounded-xl p-5">
        <pre className="overflow-x-auto text-xs leading-relaxed text-foreground/60">{docs.folderStructure}</pre>
      </div>
    </Section>
  );
}

function DeploymentSection() {
  return (
    <Section id="deployment" icon={Rocket} title="Deployment on Render">
      <p className="mb-4 text-sm text-foreground/55">
        Both services are optimized for deployment to Render using Docker. Here's how to deploy:
      </p>
      <div className="space-y-3">
        {docs.deployment.render.map((step, i) => (
          <div key={i} className="glass-light flex items-start gap-3 rounded-xl p-4">
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-accent text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="text-sm text-foreground/60">{step}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
