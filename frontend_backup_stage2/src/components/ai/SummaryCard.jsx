import { formatDate } from "../../utils/video.utils.js";
import { estimateReadingTime } from "../../utils/text.utils.js";

export function SummaryCard({ summary }) {
  if (!summary) return null;

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">{summary.summaryType || "N/A"}</p>
          <h2 className="mt-1 text-xl font-semibold text-foreground">AI Summary</h2>
        </div>
        <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
          {summary.generationStatus || "COMPLETED"}
        </span>
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-xl bg-background p-3">
          <dt className="text-foreground/45">Reading time</dt>
          <dd className="mt-1 font-medium">{estimateReadingTime(summary.summaryText || "")}</dd>
        </div>
        <div className="rounded-xl bg-background p-3">
          <dt className="text-foreground/45">AI model</dt>
          <dd className="mt-1 font-medium">{summary.aiModel || "N/A"}</dd>
        </div>
        <div className="rounded-xl bg-background p-3">
          <dt className="text-foreground/45">Generated</dt>
          <dd className="mt-1 font-medium">{formatDate(summary.createdAt)}</dd>
        </div>
      </dl>
    </section>
  );
}
