import { useState } from "react";
import { LoadingButton } from "../auth/LoadingButton.jsx";

export function ManualTranscriptForm({ videoId, language = "en", onSave, isSaving = false }) {
  const [transcript, setTranscript] = useState("");
  const [validationError, setValidationError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = transcript.trim();

    if (!trimmed) {
      setValidationError("Transcript text is required.");
      return;
    }

    setValidationError("");
    onSave({ videoId, language, transcript: trimmed });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
      noValidate
    >
      <p className="text-sm font-medium text-foreground">
        Automatic transcript unavailable.
      </p>
      <p className="mt-1 text-sm text-foreground/70">Paste transcript below.</p>

      <textarea
        value={transcript}
        onChange={(event) => {
          setTranscript(event.target.value);
          setValidationError("");
        }}
        placeholder="Paste the video transcript here..."
        className="mt-4 min-h-64 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm leading-6 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        aria-invalid={Boolean(validationError)}
      />

      {validationError && (
        <p className="mt-3 text-sm text-error">{validationError}</p>
      )}

      <div className="mt-4">
        <LoadingButton isLoading={isSaving} disabled={isSaving}>
          Save Transcript
        </LoadingButton>
      </div>
    </form>
  );
}
