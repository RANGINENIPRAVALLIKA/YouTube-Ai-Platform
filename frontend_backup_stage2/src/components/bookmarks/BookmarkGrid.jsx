import { BookmarkCard } from "./BookmarkCard.jsx";

export function BookmarkGrid({ bookmarks, onRemove }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <BookmarkCard key={bookmark.id} bookmark={bookmark} onRemove={onRemove} />
      ))}
    </div>
  );
}
