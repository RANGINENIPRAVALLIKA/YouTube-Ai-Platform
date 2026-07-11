export function LoadingConversation() {
  return (
    <div className="space-y-3" aria-label="Loading conversation">
      <div className="h-16 w-3/4 animate-pulse rounded-2xl bg-foreground/10" />
      <div className="ml-auto h-14 w-2/3 animate-pulse rounded-2xl bg-foreground/10" />
      <div className="h-20 w-4/5 animate-pulse rounded-2xl bg-foreground/10" />
    </div>
  );
}
