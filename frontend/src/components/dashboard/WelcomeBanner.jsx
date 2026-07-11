import { Sparkles } from "lucide-react";

export function WelcomeBanner({ name }) {
  return (
    <section className="glass card-hover relative overflow-hidden rounded-2xl p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/20 blur-[70px]" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-gradient-accent text-white shadow-glow">
            <Sparkles size={21} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            Welcome{name ? `, ${name}` : ""}.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/62">
            Import YouTube videos and build a focused learning workspace around
            transcripts, summaries, quizzes, and notes.
          </p>
        </div>
      </div>
    </section>
  );
}
