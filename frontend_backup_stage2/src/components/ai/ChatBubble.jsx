import { Clipboard } from "lucide-react";
import { copyText } from "../../utils/text.utils.js";

export function ChatBubble({ message }) {
  const isUser = message.role === "USER";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm",
          isUser
            ? "bg-primary text-white"
            : "border border-border bg-surface text-foreground",
        ].join(" ")}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        {!isUser && (
          <button
            type="button"
            onClick={() => copyText(message.content)}
            className="mt-2 inline-flex items-center gap-1 text-xs opacity-70 transition hover:opacity-100"
          >
            <Clipboard size={13} aria-hidden="true" />
            Copy
          </button>
        )}
      </div>
    </div>
  );
}
