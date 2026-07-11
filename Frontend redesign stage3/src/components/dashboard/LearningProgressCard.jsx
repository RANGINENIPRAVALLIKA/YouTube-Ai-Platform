export function LearningProgressCard({ progress }) {
  const percentage = Math.round(progress?.completionPercentage ?? 0);

  return (
    <section className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Learning progress</h2>
          <p className="mt-1 text-sm text-foreground/55">
            {progress?.completedVideos ?? 0} completed of {progress?.savedVideos ?? 0} imported videos.
          </p>
        </div>
        <span className="rounded-full bg-gradient-accent px-3 py-1 text-xs font-semibold text-white shadow-glow">
          {percentage}%
        </span>
      </div>
      <div className="mt-6 h-3 overflow-hidden rounded-full bg-foreground/10">
        <div
          className="h-3 rounded-full bg-gradient-accent bg-[length:200%_100%] transition-[width] duration-700 ease-premium animate-gradient-shift"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </section>
  );
}
