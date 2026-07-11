import { useEffect, useState } from "react";
import { KeyPointsCard } from "../../components/ai/KeyPointsCard.jsx";
import { SummaryCard } from "../../components/ai/SummaryCard.jsx";
import { SummaryToolbar } from "../../components/ai/SummaryToolbar.jsx";
import { SummaryViewer } from "../../components/ai/SummaryViewer.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { fetchSummaries, generateSummary } from "../../services/aiService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";
import { copyText, extractKeyPoints } from "../../utils/text.utils.js";

const SUMMARY_TYPES = ["SHORT", "DETAILED", "BULLET_POINTS", "CHAPTER_WISE"];

function getPageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

function readApiError(error) {
  return error.response?.data?.message ?? "Unable to complete the summary request.";
}

export function SummaryPage() {
  const { selectedTranscriptId, setSelectedSummary } = useLearningContext();
  const [transcriptId, setTranscriptId] = useState(selectedTranscriptId ?? "");
  const [summaryType, setSummaryType] = useState("SHORT");
  const [summaries, setSummaries] = useState([]);
  const [activeSummary, setActiveSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Load summaries on transcript change
  useEffect(() => {
    if (selectedTranscriptId) {
      setTranscriptId(selectedTranscriptId);
      loadSummaries(selectedTranscriptId);
    }
  }, [selectedTranscriptId]);

  // Sync active summary whenever summaries list or chosen summary type changes
  useEffect(() => {
    if (summaries.length > 0) {
      const found = summaries.find((s) => s.summaryType === summaryType);
      setActiveSummary(found ?? null);
      if (found) {
        setSelectedSummary(found);
      } else {
        setSelectedSummary(null);
      }
    } else {
      setActiveSummary(null);
      setSelectedSummary(null);
    }
  }, [summaryType, summaries, setSelectedSummary]);

  async function loadSummaries(targetId) {
    const id = (targetId || transcriptId || selectedTranscriptId || "").trim();
    if (!id) {
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const data = await fetchSummaries({ transcriptId: id });
      const content = getPageContent(data);
      setSummaries(content);
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGenerate() {
    const id = (selectedTranscriptId || transcriptId).trim();
    if (!id) {
      setError("Import or load a transcript before generating a summary.");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const summary = await generateSummary({ transcriptId: id, summaryType });
      setSummaries((current) => [
        summary,
        ...current.filter((item) => item.id !== summary.id && item.summaryType !== summary.summaryType),
      ]);
      notifyLearningDataChanged();
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  const hasTranscript = Boolean(selectedTranscriptId || transcriptId);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">AI learning tools</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Summary</h1>
        {selectedTranscriptId && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/60">
            Linked to Transcript: <code className="bg-background px-1.5 py-0.5 rounded text-primary text-xs">{selectedTranscriptId}</code>
          </p>
        )}
      </header>

      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm md:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-foreground/50 uppercase">Summary Type</span>
          <select
            value={summaryType}
            onChange={(event) => setSummaryType(event.target.value)}
            className="w-64 rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
          >
            {SUMMARY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end justify-end gap-2">
          <button
            type="button"
            onClick={() => loadSummaries()}
            disabled={isLoading || !hasTranscript}
            className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-foreground/[0.06] disabled:opacity-50"
          >
            Refresh List
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-error/20 bg-error/10 px-4 py-3 text-sm text-error">
          {error}
        </div>
      )}

      {isLoading ? (
        <section className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center text-sm text-foreground/55 animate-pulse">
          Loading summaries...
        </section>
      ) : activeSummary ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <main className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <SummaryToolbar
                onCopy={() => copyText(activeSummary.summaryText || "")}
                onRefresh={handleGenerate}
                isRefreshing={isLoading}
              />
            </div>
            <SummaryCard summary={activeSummary} />
            <SummaryViewer summary={activeSummary} />
          </main>
          <aside>
            <KeyPointsCard points={extractKeyPoints(activeSummary.summaryText || "")} />
          </aside>
        </div>
      ) : (
        <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center shadow-sm">
          <p className="text-sm text-foreground/55 mb-4">
            {hasTranscript
              ? `No "${summaryType.replaceAll("_", " ")}" summary generated yet for this transcript.`
              : "Import or load a transcript to generate summaries."}
          </p>
          {hasTranscript && (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading}
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60 transition shadow"
            >
              Generate Summary
            </button>
          )}
        </section>
      )}
    </div>
  );
}
