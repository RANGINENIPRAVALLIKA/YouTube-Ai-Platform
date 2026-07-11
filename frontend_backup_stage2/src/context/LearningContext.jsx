import { createContext, useCallback, useMemo, useState } from "react";

const STORAGE_KEY = "youtube_ai_learning_context";

function readInitialContext() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      selectedVideo: null,
      selectedTranscript: null,
      selectedSummary: null,
    };
  }

  try {
    return {
      selectedVideo: null,
      selectedTranscript: null,
      selectedSummary: null,
      ...JSON.parse(raw),
    };
  } catch {
    return {
      selectedVideo: null,
      selectedTranscript: null,
      selectedSummary: null,
    };
  }
}

export const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [learningContext, setLearningContext] = useState(readInitialContext);

  const updateLearningContext = useCallback((updates) => {
    setLearningContext((current) => {
      const next = { ...current, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setSelectedVideo = useCallback((video) => {
    updateLearningContext({
      selectedVideo: video,
      selectedTranscript: null,
      selectedSummary: null,
    });
  }, [updateLearningContext]);

  const setSelectedTranscript = useCallback((transcript) => {
    updateLearningContext({ selectedTranscript: transcript });
  }, [updateLearningContext]);

  const setSelectedSummary = useCallback((summary) => {
    updateLearningContext({ selectedSummary: summary });
  }, [updateLearningContext]);

  const value = useMemo(
    () => ({
      ...learningContext,
      selectedVideoId: learningContext.selectedVideo?.id ?? null,
      selectedYoutubeVideoId: learningContext.selectedVideo?.youtubeVideoId ?? null,
      selectedTranscriptId: learningContext.selectedTranscript?.id ?? null,
      selectedSummaryId: learningContext.selectedSummary?.id ?? null,
      setSelectedVideo,
      setSelectedTranscript,
      setSelectedSummary,
      updateLearningContext,
    }),
    [learningContext, setSelectedSummary, setSelectedTranscript, setSelectedVideo, updateLearningContext],
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}
