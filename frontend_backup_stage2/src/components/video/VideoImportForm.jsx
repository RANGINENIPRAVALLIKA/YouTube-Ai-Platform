import { useState } from "react";
import { isValidYouTubeUrl } from "../../utils/video.utils.js";

export function VideoImportForm({ onSubmit, isLoading, error, success }) {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [validationError, setValidationError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedUrl = youtubeUrl.trim();

    if (!trimmedUrl) {
      setValidationError("YouTube URL is required.");
      return;
    }

    if (!isValidYouTubeUrl(trimmedUrl)) {
      setValidationError("Enter a valid YouTube video URL.");
      return;
    }

    setValidationError("");
    onSubmit({ youtubeUrl: trimmedUrl });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-surface p-6 shadow-soft" noValidate>
      <label htmlFor="youtube-url" className="text-sm font-medium text-foreground">
        YouTube URL
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="youtube-url"
          type="url"
          value={youtubeUrl}
          onChange={(event) => {
            setYoutubeUrl(event.target.value);
            setValidationError("");
          }}
          placeholder="https://www.youtube.com/watch?v=..."
          className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
          aria-invalid={Boolean(validationError || error)}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isLoading ? "Importing..." : "Import video"}
        </button>
      </div>
      {(validationError || error) && (
        <p className="mt-3 text-sm text-error">{validationError || error}</p>
      )}
      {success && <p className="mt-3 text-sm text-success">{success}</p>}
    </form>
  );
}
