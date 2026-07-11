export function QuizResult({ result, onRestart }) {
  if (!result) {
    return null;
  }

  return (
    <section className="glass animate-scale-in rounded-2xl p-6">
      <p className="text-sm font-medium text-gradient">Score</p>
      <h2 className="mt-2 font-display text-4xl italic text-foreground">
        {result.score}/{result.maxScore}
      </h2>
      <p className="mt-1 text-sm text-foreground/60">{Math.round(result.percentage ?? 0)}% completion score</p>
      <button type="button" onClick={onRestart} className="btn-secondary mt-5 px-4 py-2">
        Restart quiz
      </button>
    </section>
  );
}
