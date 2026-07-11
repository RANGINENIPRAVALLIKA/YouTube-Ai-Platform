import { Clipboard, Download, RefreshCw } from "lucide-react";

export function SummaryToolbar({ onCopy, onRefresh, isRefreshing }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium transition hover:bg-foreground/[0.06]"
      >
        <Clipboard size={16} aria-hidden="true" />
        Copy
      </button>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium transition hover:bg-foreground/[0.06] disabled:opacity-60"
      >
        <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} aria-hidden="true" />
        Regenerate
      </button>
      <button
        type="button"
        disabled
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium opacity-50"
      >
        <Download size={16} aria-hidden="true" />
        Download
      </button>
    </div>
  );
}
