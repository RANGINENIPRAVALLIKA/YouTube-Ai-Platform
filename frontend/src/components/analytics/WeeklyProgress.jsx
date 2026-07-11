export function WeeklyProgress({ events = 0 }) {
  return (
    <section className="glass rounded-2xl p-5">
      <h2 className="font-semibold text-foreground">Weekly progress</h2>
      <p className="mt-3 font-display text-4xl italic text-foreground">{events}</p>
      <p className="mt-1 text-sm text-foreground/55">Progress events recorded by the backend this week.</p>
    </section>
  );
}
