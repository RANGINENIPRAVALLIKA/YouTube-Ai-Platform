import { useEffect, useState } from "react";
import { EmptyNotes } from "../../components/notes/EmptyNotes.jsx";
import { NotesEditor } from "../../components/notes/NotesEditor.jsx";
import { NotesList } from "../../components/notes/NotesList.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { useToast } from "../../hooks/useToast.js";
import { createNote, deleteNote, fetchNotes, updateNote } from "../../services/notesService.js";

const emptyNote = { title: "", content: "", pinned: false };

function pageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

function readApiError(error, fallback) {
  const validationErrors = error.response?.data?.validationErrors;
  if (validationErrors) {
    return Object.values(validationErrors).join(" ");
  }
  return error.response?.data?.message ?? fallback;
}

export function NotesPage() {
  const { notify } = useToast();
  const { selectedVideoId, selectedTranscriptId, selectedSummaryId } = useLearningContext();
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(emptyNote);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotes(search = query) {
    setIsLoading(true);
    try {
      const data = await fetchNotes({ query: search });
      setNotes(pageContent(data));
      setError("");
    } catch {
      setError("Unable to load notes.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { loadNotes(""); }, []);

  async function saveNote(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError("Title and content are required.");
      return;
    }
    try {
      if (editingId) {
        await updateNote({ id: editingId, payload: form });
        notify("Note updated.");
      } else {
        await createNote({
          videoId: selectedVideoId,
          transcriptId: selectedTranscriptId,
          summaryId: selectedSummaryId,
          ...form,
        });
        notify("Note created.");
      }
      setForm(emptyNote);
      setEditingId(null);
      await loadNotes();
    } catch (requestError) {
      setError(readApiError(requestError, "Unable to save note."));
    }
  }

  async function removeNote(id) {
    await deleteNote(id);
    notify("Note deleted.");
    await loadNotes();
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Personal knowledge</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Notes</h1>
        {(selectedVideoId || selectedTranscriptId || selectedSummaryId) && (
          <p className="mt-2 text-sm text-foreground/60">
            New notes will be linked to the selected learning item.
          </p>
        )}
      </header>
      <NotesEditor form={form} onChange={setForm} onSubmit={saveNote} onCancel={() => { setForm(emptyNote); setEditingId(null); }} isEditing={Boolean(editingId)} />
      <form onSubmit={(event) => { event.preventDefault(); loadNotes(query); }} className="flex gap-2">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search notes" className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary" />
        <button className="rounded-xl border border-border px-4 py-3 text-sm font-medium">Search</button>
      </form>
      {error && <p className="rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {isLoading ? <div className="h-40 animate-pulse rounded-2xl border border-border bg-surface" /> : notes.length ? <NotesList notes={notes} onEdit={(note) => { setEditingId(note.id); setForm({ title: note.title, content: note.content, pinned: note.pinned }); }} onDelete={removeNote} /> : <EmptyNotes />}
    </div>
  );
}
