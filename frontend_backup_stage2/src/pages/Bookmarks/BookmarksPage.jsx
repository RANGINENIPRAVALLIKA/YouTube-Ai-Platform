import { useEffect, useState } from "react";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid.jsx";
import { EmptyBookmarks } from "../../components/bookmarks/EmptyBookmarks.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { useToast } from "../../hooks/useToast.js";
import { createBookmark, deleteBookmark, fetchBookmarks } from "../../services/bookmarkService.js";

const emptyBookmark = {
  timestampSeconds: 0,
  transcriptSection: "",
  summarySection: "",
  personalComment: "",
};

function pageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

export function BookmarksPage() {
  const { notify } = useToast();
  const { selectedVideoId, selectedTranscriptId, selectedSummaryId } = useLearningContext();
  const [bookmarks, setBookmarks] = useState([]);
  const [form, setForm] = useState(emptyBookmark);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function load(search = query) {
    setIsLoading(true);
    try {
      const data = await fetchBookmarks({ query: search });
      setBookmarks(pageContent(data));
      setError("");
    } catch {
      setError("Unable to load bookmarks.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { load(""); }, []);

  async function remove(id) {
    await deleteBookmark(id);
    notify("Bookmark removed.");
    await load();
  }

  async function saveBookmark(event) {
    event.preventDefault();
    if (!selectedVideoId) {
      setError("Import or select a video before creating a bookmark.");
      return;
    }
    try {
      await createBookmark({
        videoId: selectedVideoId,
        transcriptId: selectedTranscriptId,
        summaryId: selectedSummaryId,
        timestampSeconds: Number(form.timestampSeconds),
        transcriptSection: form.transcriptSection.trim() || null,
        summarySection: form.summarySection.trim() || null,
        personalComment: form.personalComment.trim() || null,
      });
      setForm(emptyBookmark);
      notify("Bookmark created.");
      await load();
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? "Unable to create bookmark.");
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Saved moments</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Bookmarks</h1>
        <p className="mt-2 text-sm text-foreground/60">
          Bookmarks are linked to the currently selected video and transcript.
        </p>
      </header>
      <form onSubmit={saveBookmark} className="grid gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm lg:grid-cols-3">
        <input type="number" min="0" value={form.timestampSeconds} onChange={(event) => setForm({ ...form, timestampSeconds: event.target.value })} placeholder="Timestamp seconds" className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary" />
        <input value={form.personalComment} onChange={(event) => setForm({ ...form, personalComment: event.target.value })} placeholder="Personal comment" className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary" />
        <input value={form.transcriptSection} onChange={(event) => setForm({ ...form, transcriptSection: event.target.value })} placeholder="Transcript section" className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary" />
        <input value={form.summarySection} onChange={(event) => setForm({ ...form, summarySection: event.target.value })} placeholder="Summary section" className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary" />
        <button className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white">Create bookmark</button>
      </form>
      <form onSubmit={(event) => { event.preventDefault(); load(query); }} className="flex gap-2">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter bookmarks" className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary" />
        <button className="rounded-xl border border-border px-4 py-3 text-sm font-medium">Filter</button>
      </form>
      {error && <p className="rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {isLoading ? <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface" /> : bookmarks.length ? <BookmarkGrid bookmarks={bookmarks} onRemove={remove} /> : <EmptyBookmarks />}
    </div>
  );
}
