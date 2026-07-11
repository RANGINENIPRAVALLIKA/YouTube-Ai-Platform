export function SummaryViewer({ summary }) {
  if (!summary?.summaryText) {
    return (
      <article className="glass rounded-2xl p-5 text-center text-foreground/50">
        No summary content available.
      </article>
    );
  }

  return (
    <article className="glass prose prose-sm max-w-none rounded-2xl p-6 leading-7 text-foreground">
      {summary.summaryText.split("\n").map((line, index) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("# ")) {
          return (
            <h1 key={index} className="mt-6 mb-3 border-b border-border pb-1 font-display text-2xl italic text-foreground">
              {trimmed.substring(2)}
            </h1>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={index} className="mt-5 mb-2 text-xl font-semibold text-foreground">
              {trimmed.substring(3)}
            </h2>
          );
        }
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={index} className="mt-4 mb-2 text-lg font-semibold text-foreground">
              {trimmed.substring(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          return (
            <li key={index} className="ml-5 mb-1 list-disc text-foreground/80">
              {trimmed.substring(2)}
            </li>
          );
        }
        if (!trimmed) {
          return <div key={index} className="h-2" />;
        }
        return (
          <p key={index} className="mb-3 text-foreground/80">
            {line}
          </p>
        );
      })}
    </article>
  );
}
