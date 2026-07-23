import { motion } from "framer-motion";

const technologies = [
  "React 19",
  "Spring Boot",
  "PostgreSQL",
  "Google Gemini",
  "Tailwind CSS",
  "Docker",
  "Java 21",
  "JWT Auth",
];

export default function TrustedBy() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-sm font-medium text-foreground/40"
        >
          Built with a modern, production-grade technology stack
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
          {technologies.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-base font-semibold text-foreground/30 transition-colors hover:text-foreground/60 sm:text-lg"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
