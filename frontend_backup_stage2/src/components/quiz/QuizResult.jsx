export function QuizResult({ result, onRestart }) {
  if (!result) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <p className="text-sm font-medium text-primary">Score</p>
      <h2 className="mt-2 text-3xl font-semibold text-foreground">
        {result.score}/{result.maxScore}
      </h2>
      <p className="mt-1 text-sm text-foreground/60">{Math.round(result.percentage ?? 0)}% completion score</p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-5 rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-foreground/[0.06]"
      >
        Restart quiz
      </button>
    </section>
  );
}
