export function ProgressChart({ percentage = 0 }) {
  const value = Math.round(percentage);

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <h2 className="font-semibold text-foreground">Learning progress</h2>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-background">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${value}%` }} />
      </div>
      <p className="mt-3 text-sm text-foreground/60">{value}% completion based on backend learning progress.</p>
    </section>
  );
}
