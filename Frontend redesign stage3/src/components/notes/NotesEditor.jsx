export function NotesEditor({ form, onChange, onSubmit, onCancel, isSaving, isEditing }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <input
        value={form.title}
        onChange={(event) => onChange({ ...form, title: event.target.value })}
        placeholder="Note title"
        className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
      <textarea
        value={form.content}
        onChange={(event) => onChange({ ...form, content: event.target.value })}
        placeholder="Write rich learning notes here..."
        className="min-h-52 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm leading-6 outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
      <label className="flex items-center gap-2 text-sm text-foreground/70">
        <input type="checkbox" checked={form.pinned} onChange={(event) => onChange({ ...form, pinned: event.target.checked })} />
        Pin note
      </label>
      <div className="flex gap-2">
        <button type="submit" disabled={isSaving} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {isEditing ? "Update note" : "Create note"}
        </button>
        {isEditing && (
          <button type="button" onClick={onCancel} className="rounded-xl border border-border px-4 py-2 text-sm font-medium">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
