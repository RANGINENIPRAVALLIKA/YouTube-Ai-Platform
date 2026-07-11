export function UserStats({ progress, quizStatistics }) {
  const stats = [
    ["Saved videos", progress?.savedVideos ?? 0],
    ["Summaries", progress?.summaries ?? 0],
    ["Translations", progress?.translations ?? 0],
    ["Quiz attempts", quizStatistics?.attempts ?? 0],
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(([label, value]) => (
        <article key={label} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <p className="text-sm text-foreground/55">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
        </article>
      ))}
    </section>
  );
}
