import { Send } from "lucide-react";
import { useState } from "react";

export function ChatInput({ onSend, isSending, disabled }) {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || isSending || disabled) {
      return;
    }
    onSend(trimmed);
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="sticky bottom-0 border-t border-border bg-background/80 py-4 backdrop-blur-xl">
      <div className="glass flex gap-2 rounded-2xl p-2 shadow-soft transition-colors focus-within:border-primary/40">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask a question about the transcript..."
          rows={1}
          disabled={disabled}
          className="min-h-11 flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-foreground/35"
          aria-label="Chat message"
        />
        <button
          type="submit"
          disabled={isSending || disabled}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-accent text-white shadow-glow transition-transform duration-300 hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
          aria-label="Send message"
        >
          <Send size={18} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
