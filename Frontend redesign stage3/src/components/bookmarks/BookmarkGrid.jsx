import { Reveal } from "../common/Reveal.jsx";
import { BookmarkCard } from "./BookmarkCard.jsx";

export function BookmarkGrid({ bookmarks, onRemove }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {bookmarks.map((bookmark, index) => (
        <Reveal key={bookmark.id} delay={Math.min(index, 6) * 60}>
          <BookmarkCard bookmark={bookmark} onRemove={onRemove} />
        </Reveal>
      ))}
    </div>
  );
}
