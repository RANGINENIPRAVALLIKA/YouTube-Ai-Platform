import { formatDate } from "../../utils/video.utils.js";

export function TranslationCard({ translation }) {
  if (!translation) return null;

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">
            {translation.sourceLanguage || "N/A"} to {translation.targetLanguage || "N/A"}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-foreground">Translation</h2>
        </div>
        <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
          {translation.translationStatus || "COMPLETED"}
        </span>
      </div>
      <p className="mt-4 text-sm text-foreground/55">
        Generated with {translation.aiModel || "N/A"} on {formatDate(translation.createdAt)}
      </p>
    </section>
  );
}
