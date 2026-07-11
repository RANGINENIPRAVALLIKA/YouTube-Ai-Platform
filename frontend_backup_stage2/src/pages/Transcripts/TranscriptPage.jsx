import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { fetchTranscript, importTranscript } from "../../services/transcriptService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";

function readError(error, fallback) {
  return error.response?.data?.message ?? fallback;
}

export function TranscriptPage() {
  const [searchParams] = useSearchParams();
  const { selectedYoutubeVideoId, setSelectedTranscript } = useLearningContext();
  const [videoId, setVideoId] = useState(searchParams.get("videoId") ?? selectedYoutubeVideoId ?? "");
  const [language, setLanguage] = useState("en");
  const [transcript, setTranscript] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadTranscript(event) {
    event?.preventDefault();
    const id = videoId.trim();
    if (!id) {
      setError("Enter a video ID to load a transcript.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const response = await fetchTranscript(id);
      setTranscript(response);
      setSelectedTranscript(response);
    } catch (requestError) {
      setTranscript(null);
      setError(readError(requestError, "Transcript not found for this video."));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleImport() {
    const id = videoId.trim();
    if (!id) {
      setError("Enter a video ID before importing transcript.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const response = await importTranscript({ videoId: id, language: language.trim() || "en" });
      setTranscript(response);
      setSelectedTranscript(response);
      notifyLearningDataChanged();
    } catch (requestError) {
      setError(readError(requestError, "Unable to import transcript."));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (videoId) {
      loadTranscript();
    }
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Transcript</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Video Transcript</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/60">
          Load or import a transcript for an existing saved YouTube video.
        </p>
      </header>

      <form onSubmit={loadTranscript} className="grid gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm lg:grid-cols-[1fr_160px_auto_auto]">
        <input
          value={videoId}
          onChange={(event) => setVideoId(event.target.value)}
          placeholder="Video ID"
          className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
        />
        <input
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          placeholder="en"
          className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary"
        />
        <button type="submit" disabled={isLoading} className="rounded-xl border border-border px-4 py-3 text-sm font-medium disabled:opacity-60">
          Load
        </button>
        <button type="button" onClick={handleImport} disabled={isLoading} className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
          Import
        </button>
      </form>

      {error && <p className="rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {isLoading && <div className="h-48 animate-pulse rounded-2xl border border-border bg-surface" />}
      {!isLoading && transcript && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Transcript loaded</h2>
              <p className="mt-1 text-sm text-foreground/55">
                {transcript.language} / {transcript.source} / {transcript.status}
              </p>
            </div>
            <p className="text-xs text-foreground/45">Transcript ID: {transcript.id}</p>
          </div>
          <p className="mt-4 max-h-[60vh] overflow-auto whitespace-pre-wrap text-sm leading-6 text-foreground/70">
            {transcript.transcriptText}
          </p>
        </section>
      )}
      {!isLoading && !transcript && !error && (
        <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-foreground/55">
          Enter a video ID to load or import its transcript.
        </section>
      )}
    </div>
  );
}
