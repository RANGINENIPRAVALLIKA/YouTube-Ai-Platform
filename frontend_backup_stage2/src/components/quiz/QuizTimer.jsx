export function QuizTimer({ label = "Timer unavailable" }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 text-sm text-foreground/60 shadow-sm">
      {label}
    </div>
  );
}
