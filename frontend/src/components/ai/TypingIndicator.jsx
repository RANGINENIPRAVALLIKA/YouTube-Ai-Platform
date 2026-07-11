export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in" aria-label="AI is typing">
      <div className="glass flex items-center gap-1 rounded-2xl px-4 py-3">
        <span className="size-2 animate-bounce rounded-full bg-gradient-accent" />
        <span className="size-2 animate-bounce rounded-full bg-gradient-accent [animation-delay:120ms]" />
        <span className="size-2 animate-bounce rounded-full bg-gradient-accent [animation-delay:240ms]" />
      </div>
    </div>
  );
}
