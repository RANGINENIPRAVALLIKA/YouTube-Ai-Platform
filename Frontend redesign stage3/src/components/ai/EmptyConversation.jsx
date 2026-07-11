import { MessagesSquare } from "lucide-react";

export function EmptyConversation() {
  return (
    <div className="glass flex min-h-80 items-center justify-center rounded-2xl border-dashed p-8 text-center">
      <div>
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MessagesSquare size={22} aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Start a transcript-grounded chat</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-foreground/58">
          Create a session with a transcript id, then ask questions about that video.
        </p>
      </div>
    </div>
  );
}
