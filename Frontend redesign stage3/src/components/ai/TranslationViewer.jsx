export function TranslationViewer({ translation }) {
  if (!translation?.translatedText) {
    return (
      <article className="glass rounded-2xl p-5 text-center text-foreground/50">
        No translation content available.
      </article>
    );
  }

  return (
    <article className="glass rounded-2xl p-5 text-sm leading-7 text-foreground/75">
      <p className="whitespace-pre-wrap">{translation.translatedText}</p>
    </article>
  );
}
