export function EmptyConversation() {
  return (
    <div className="flex min-h-80 items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Start a transcript-grounded chat</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-foreground/58">
          Create a session with a transcript id, then ask questions about that video.
        </p>
      </div>
    </div>
  );
}
