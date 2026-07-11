export function EmptyBookmarks() {
  return (
    <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <h2 className="font-semibold text-foreground">No bookmarks yet</h2>
      <p className="mt-2 text-sm text-foreground/60">Save timestamps and transcript sections from videos you want to revisit.</p>
    </section>
  );
}
