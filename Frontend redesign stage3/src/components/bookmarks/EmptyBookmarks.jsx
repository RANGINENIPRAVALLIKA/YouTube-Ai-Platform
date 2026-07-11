import { BookmarkPlus } from "lucide-react";

export function EmptyBookmarks() {
  return (
    <section className="glass rounded-2xl border-dashed p-8 text-center">
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <BookmarkPlus size={22} aria-hidden="true" />
      </div>
      <h2 className="font-semibold text-foreground">No bookmarks yet</h2>
      <p className="mt-2 text-sm text-foreground/60">Save timestamps and transcript sections from videos you want to revisit.</p>
    </section>
  );
}
