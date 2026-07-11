export function TypingIndicator() {
  return (
    <div className="flex justify-start" aria-label="AI is typing">
      <div className="flex items-center gap-1 rounded-2xl border border-border bg-surface px-4 py-3">
        <span className="size-2 animate-bounce rounded-full bg-primary" />
        <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
        <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
      </div>
    </div>
  );
}
