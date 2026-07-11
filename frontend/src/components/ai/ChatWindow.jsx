import { useEffect, useRef } from "react";
import { ChatMessage } from "./ChatMessage.jsx";
import { EmptyConversation } from "./EmptyConversation.jsx";
import { LoadingConversation } from "./LoadingConversation.jsx";
import { TypingIndicator } from "./TypingIndicator.jsx";

export function ChatWindow({ messages, isLoading, isTyping }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (isLoading) {
    return <LoadingConversation />;
  }

  if (!messages.length) {
    return <EmptyConversation />;
  }

  return (
    <section className="min-h-96 space-y-4 rounded-2xl border border-border bg-background/40 p-4">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={endRef} />
    </section>
  );
}
