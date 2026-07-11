import { Clipboard, Download, RefreshCw } from "lucide-react";

export function SummaryToolbar({ onCopy, onRefresh, isRefreshing }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={onCopy} className="btn-secondary px-3 py-2">
        <Clipboard size={16} aria-hidden="true" />
        Copy
      </button>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="btn-secondary px-3 py-2"
      >
        <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} aria-hidden="true" />
        Regenerate
      </button>
      <button type="button" disabled className="btn-secondary px-3 py-2 opacity-50">
        <Download size={16} aria-hidden="true" />
        Download
      </button>
    </div>
  );
}
