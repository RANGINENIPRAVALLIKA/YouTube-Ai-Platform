import { BookmarkX } from "lucide-react";
import { formatDate } from "../../utils/video.utils.js";

export function BookmarkCard({ bookmark, onRemove }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-primary">{bookmark.timestampSeconds}s</p>
          <h3 className="mt-1 font-semibold text-foreground">Video bookmark</h3>
        </div>
        <button type="button" onClick={() => onRemove(bookmark.id)} className="rounded-lg p-2 text-error hover:bg-error/10" aria-label="Remove bookmark">
          <BookmarkX size={18} aria-hidden="true" />
        </button>
      </div>
      {bookmark.personalComment && <p className="mt-3 text-sm leading-6 text-foreground/70">{bookmark.personalComment}</p>}
      {bookmark.transcriptSection && <p className="mt-3 rounded-xl bg-background p-3 text-sm text-foreground/60">{bookmark.transcriptSection}</p>}
      <p className="mt-4 text-xs text-foreground/45">{formatDate(bookmark.createdAt)}</p>
    </article>
  );
}
