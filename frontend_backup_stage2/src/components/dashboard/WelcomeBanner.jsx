import { Sparkles } from "lucide-react";

export function WelcomeBanner({ name }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
