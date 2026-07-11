export function WeeklyProgress({ events = 0 }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <h2 className="font-semibold text-foreground">Weekly progress</h2>
      <p className="mt-3 text-3xl font-semibold text-foreground">{events}</p>
      <p className="mt-1 text-sm text-foreground/55">Progress events recorded by the backend this week.</p>
    </section>
  );
}
