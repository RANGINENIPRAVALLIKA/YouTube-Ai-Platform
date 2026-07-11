export function TranslationViewer({ translation }) {
  if (!translation?.translatedText) {
    return (
      <article className="rounded-2xl border border-border bg-background p-5 text-foreground/50 text-center">
        No translation content available.
      </article>
    );
  }

  return (
    <article className="rounded-2xl border border-border bg-background p-5 text-sm leading-7 text-foreground/75">
      <p className="whitespace-pre-wrap">{translation.translatedText}</p>
    </article>
  );
}
