export function LoadingQuiz() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-32 animate-pulse rounded-2xl border border-border bg-surface" />
      ))}
    </div>
  );
}
