export function LoadingConversation() {
  return (
    <div className="space-y-3" aria-label="Loading conversation">
      <div className="skeleton h-16 w-3/4 rounded-2xl" />
      <div className="skeleton ml-auto h-14 w-2/3 rounded-2xl" />
      <div className="skeleton h-20 w-4/5 rounded-2xl" />
    </div>
  );
}
