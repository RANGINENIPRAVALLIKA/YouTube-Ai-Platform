import { Pin, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/video.utils.js";

export function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <button type="button" onClick={() => onEdit(note)} className="text-left">
          <h3 className="font-semibold text-foreground">{note.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-foreground/60">{note.content}</p>
        </button>
        {note.pinned && <Pin size={16} className="text-primary" aria-label="Pinned" />}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-foreground/45">
        <span>{formatDate(note.updatedAt)}</span>
        <button type="button" onClick={() => onDelete(note.id)} className="rounded-lg p-2 text-error hover:bg-error/10" aria-label="Delete note">
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
