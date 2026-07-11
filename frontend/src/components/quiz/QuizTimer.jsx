export function QuizTimer({ label = "Timer unavailable" }) {
  return (
    <div className="glass rounded-2xl p-4 text-sm text-foreground/60">
      {label}
    </div>
  );
}
