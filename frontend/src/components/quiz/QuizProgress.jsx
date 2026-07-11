export function QuizProgress({ current, total }) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Progress</span>
        <span className="text-foreground/55">{current} of {total}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-background/60">
        <div
          className="h-full rounded-full bg-gradient-accent bg-[length:200%_100%] transition-all duration-500 ease-premium animate-gradient-shift"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
