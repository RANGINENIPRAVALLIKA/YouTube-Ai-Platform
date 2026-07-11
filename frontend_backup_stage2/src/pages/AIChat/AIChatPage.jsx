import { useEffect, useMemo, useState } from "react";
import { ChatInput } from "../../components/ai/ChatInput.jsx";
import { ChatWindow } from "../../components/ai/ChatWindow.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { createChatSession, fetchChatMessages, fetchChatSessions, sendChatMessage } from "../../services/aiService.js";

function getPageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

function readApiError(error) {
  return error.response?.data?.message ?? "Unable to complete the chat request.";
}

function createLocalUserMessage(content) {
  return {
    id: `local-${crypto.randomUUID()}`,
    role: "USER",
    content,
    createdAt: new Date().toISOString(),
  };
}

export function AIChatPage() {
  const { selectedTranscriptId } = useLearningContext();
  const [transcriptId, setTranscriptId] = useState(selectedTranscriptId ?? "");
  const [sessions, setSessions] = useState([]);
  const [session, setSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [lastPrompt, setLastPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const sessionTitle = useMemo(() => {
    if (!session) {
      return "No active session";
    }
    return session.title || `Transcript ${session.transcriptId}`;
  }, [session]);

  useEffect(() => {
    if (selectedTranscriptId) {
      setTranscriptId(selectedTranscriptId);
    }
  }, [selectedTranscriptId]);

  useEffect(() => {
    let mounted = true;
    async function loadSessions() {
      try {
        const page = await fetchChatSessions();
        if (mounted) {
          setSessions(getPageContent(page));
        }
      } catch {
        if (mounted) {
          setSessions([]);
        }
      }
    }
    loadSessions();
    return () => {
      mounted = false;
    };
  }, []);

  async function openSession(sessionId) {
    const selectedSession = sessions.find((item) => item.id === sessionId);
    if (!selectedSession) {
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const page = await fetchChatMessages({ sessionId });
      setSession(selectedSession);
      setTranscriptId(selectedSession.transcriptId);
      setMessages(getPageContent(page));
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function startSession(event) {
    event.preventDefault();
    const id = transcriptId.trim();
    if (!id) {
      setError("Import or load a transcript before starting chat.");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const createdSession = await createChatSession({
        transcriptId: id,
        title: `Transcript ${id} chat`,
      });
      const page = await fetchChatMessages({ sessionId: createdSession.id });
      setSession(createdSession);
      setSessions((current) => [createdSession, ...current.filter((item) => item.id !== createdSession.id)]);
      setMessages(getPageContent(page));
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSend(message) {
    if (!session) {
      setError("Start a chat session before sending a message.");
      return;
    }

    setMessages((current) => [...current, createLocalUserMessage(message)]);
    setLastPrompt(message);
    setIsSending(true);
    setError("");
    try {
      const aiResponse = await sendChatMessage({ sessionId: session.id, message });
      setMessages((current) => [...current, aiResponse]);
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsSending(false);
    }
  }

  function clearChat() {
    setSession(null);
    setMessages([]);
    setLastPrompt("");
    setError("");
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Transcript-grounded assistant</p>
          <h1 className="mt-2 text-2xl font-semibold text-foreground">AI Chat</h1>
          {selectedTranscriptId && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/60">
              Using selected transcript {selectedTranscriptId}.
            </p>
          )}
        </div>
        <button type="button" onClick={clearChat} className="rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-foreground/[0.06]">
          Clear chat
        </button>
      </header>

      <form onSubmit={startSession} className="grid gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:grid-cols-[1fr_auto]">
        <p className="self-center text-sm text-foreground/60">
          {transcriptId ? `Ready to chat with transcript ${transcriptId}.` : "Import or load a transcript before starting chat."}
        </p>
        <button type="submit" disabled={isLoading} className="self-end rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
          Start session
        </button>
      </form>

      {sessions.length > 0 && (
        <label className="block rounded-2xl border border-border bg-surface p-4 text-sm font-medium text-foreground shadow-sm">
          Conversation history
          <select
            value={session?.id ?? ""}
            onChange={(event) => openSession(event.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
          >
            <option value="">Select a previous session</option>
            {sessions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title || `Transcript ${item.transcriptId}`}
              </option>
            ))}
          </select>
        </label>
      )}

      {error && <p className="rounded-xl border border-error/20 bg-error/10 px-4 py-3 text-sm text-error">{error}</p>}

      <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground">{sessionTitle}</h2>
            <p className="text-sm text-foreground/50">Messages stay scoped to the active transcript session.</p>
          </div>
          <button
            type="button"
            onClick={() => lastPrompt && handleSend(lastPrompt)}
            disabled={!lastPrompt || isSending || !session}
            className="rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-foreground/[0.06] disabled:opacity-50"
          >
            Retry last
          </button>
        </div>
        <ChatWindow messages={messages} isLoading={isLoading} isTyping={isSending} />
        <ChatInput onSend={handleSend} isSending={isSending} disabled={!session || isLoading} />
      </section>
    </div>
  );
}
