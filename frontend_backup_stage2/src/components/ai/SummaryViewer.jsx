export function SummaryViewer({ summary }) {
  if (!summary?.summaryText) {
    return (
      <article className="rounded-2xl border border-border bg-background p-5 text-foreground/50 text-center">
        No summary content available.
      </article>
    );
  }

  return (
    <article className="prose prose-sm max-w-none rounded-2xl border border-border bg-background p-6 text-foreground leading-7">
      {summary.summaryText.split("\n").map((line, index) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("# ")) {
          return (
            <h1 key={index} className="text-2xl font-bold mt-6 mb-3 text-foreground border-b border-border pb-1">
              {trimmed.substring(2)}
            </h1>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={index} className="text-xl font-semibold mt-5 mb-2 text-foreground">
              {trimmed.substring(3)}
            </h2>
          );
        }
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={index} className="text-lg font-semibold mt-4 mb-2 text-foreground">
              {trimmed.substring(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          return (
            <li key={index} className="ml-5 list-disc mb-1 text-foreground/80">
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
