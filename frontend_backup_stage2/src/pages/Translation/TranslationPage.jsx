import { useEffect, useState } from "react";
import { LanguageSelector } from "../../components/ai/LanguageSelector.jsx";
import { TranslationCard } from "../../components/ai/TranslationCard.jsx";
import { TranslationToolbar } from "../../components/ai/TranslationToolbar.jsx";
import { TranslationViewer } from "../../components/ai/TranslationViewer.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { fetchTranslations, generateTranslation } from "../../services/aiService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";
import { copyText } from "../../utils/text.utils.js";

function getPageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

function readApiError(error) {
  return error.response?.data?.message ?? "Unable to complete the translation request.";
}

export function TranslationPage() {
  const { selectedTranscriptId } = useLearningContext();
  const [transcriptId, setTranscriptId] = useState(selectedTranscriptId ?? "");
  const [targetLanguage, setTargetLanguage] = useState("ENGLISH");
  const [translations, setTranslations] = useState([]);
  const [activeTranslation, setActiveTranslation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Load translations on transcript change
  useEffect(() => {
    if (selectedTranscriptId) {
      setTranscriptId(selectedTranscriptId);
      loadTranslations(selectedTranscriptId);
    }
  }, [selectedTranscriptId]);

  // Sync active translation when target language or translations list changes
  useEffect(() => {
    if (translations.length > 0) {
      const found = translations.find((t) => t.targetLanguage === targetLanguage);
      setActiveTranslation(found ?? null);
    } else {
      setActiveTranslation(null);
    }
  }, [targetLanguage, translations]);

  async function loadTranslations(targetId) {
    const id = (targetId || transcriptId || selectedTranscriptId || "").trim();
    if (!id) {
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const data = await fetchTranslations({ transcriptId: id });
      const content = getPageContent(data);
      setTranslations(content);
    } catch (requestError) {
      setError(readApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGenerate() {
    const id = (selectedTranscriptId || transcriptId).trim();
    if (!id) {
      setError("Import or load a transcript before generating a translation.");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const translation = await generateTranslation({ transcriptId: id, targetLanguage });
      setTranslations((current) => [
        translation,
        ...current.filter((item) => item.id !== translation.id && item.targetLanguage !== translation.targetLanguage),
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
        <p className="text-sm font-medium text-primary">Multilingual learning</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Translation</h1>
        {selectedTranscriptId && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/60">
            Linked to Transcript: <code className="bg-background px-1.5 py-0.5 rounded text-primary text-xs">{selectedTranscriptId}</code>
          </p>
        )}
      </header>

      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm md:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-1.5 w-64">
          <LanguageSelector value={targetLanguage} onChange={setTargetLanguage} />
        </div>
        <div className="flex items-end justify-end gap-2">
          <button
            type="button"
            onClick={() => loadTranslations()}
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
          Loading translations...
        </section>
      ) : activeTranslation ? (
        <main className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TranslationToolbar
              onCopy={() => copyText(activeTranslation.translatedText || "")}
              onRefresh={handleGenerate}
              isRefreshing={isLoading}
            />
          </div>
          <TranslationCard translation={activeTranslation} />
          <TranslationViewer translation={activeTranslation} />
        </main>
      ) : (
        <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center shadow-sm">
          <p className="text-sm text-foreground/55 mb-4">
            {hasTranscript
              ? `No translation generated for "${targetLanguage.replaceAll("_", " ")}" yet.`
              : "Import or load a transcript to generate translations."}
          </p>
          {hasTranscript && (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading}
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60 transition shadow"
            >
              Translate Transcript
            </button>
          )}
        </section>
      )}
    </div>
  );
}
