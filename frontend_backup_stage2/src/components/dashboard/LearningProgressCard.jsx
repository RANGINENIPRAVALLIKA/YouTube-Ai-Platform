export function LearningProgressCard({ progress }) {
  const percentage = Math.round(progress?.completionPercentage ?? 0);

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Learning progress</h2>
          <p className="mt-1 text-sm text-foreground/55">
            {progress?.completedVideos ?? 0} completed of {progress?.savedVideos ?? 0} imported videos.
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {percentage}%
        </span>
      </div>
      <div className="mt-6 h-3 rounded-full bg-foreground/10">
        <div className="h-3 rounded-full bg-primary" style={{ width: `${percentage}%` }} />
      </div>
    </section>
  );
}
