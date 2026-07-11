export function ProgressChart({ percentage = 0 }) {
  const value = Math.round(percentage);

  return (
    <section className="glass rounded-2xl p-5">
      <h2 className="font-semibold text-foreground">Learning progress</h2>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-background/60">
        <div
          className="h-full rounded-full bg-gradient-accent bg-[length:200%_100%] transition-all duration-700 ease-premium animate-gradient-shift"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-foreground/60">{value}% completion based on backend learning progress.</p>
    </section>
  );
}
