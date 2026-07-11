export function EmptyNotes() {
  return (
    <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <h2 className="font-semibold text-foreground">No notes yet</h2>
      <p className="mt-2 text-sm text-foreground/60">Create your first note and link it to a video, transcript, or summary later.</p>
    </section>
  );
}
