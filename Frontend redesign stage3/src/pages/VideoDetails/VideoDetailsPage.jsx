import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader.jsx";
import { ManualTranscriptForm } from "../../components/video/ManualTranscriptForm.jsx";
import { VideoDetailsCard } from "../../components/video/VideoDetailsCard.jsx";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { updateLearningProgress } from "../../services/analyticsService.js";
import { fetchChatSessions, fetchSummaries, fetchTranslations } from "../../services/aiService.js";
import { fetchBookmarks } from "../../services/bookmarkService.js";
import { fetchNotes } from "../../services/notesService.js";
import { fetchQuizzes } from "../../services/quizService.js";
import { fetchTranscript, importTranscript, saveManualTranscript } from "../../services/transcriptService.js";
import { fetchVideoDetails } from "../../services/youtubeService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";

export function VideoDetailsPage() {
  const { id } = useParams();
  const { setSelectedVideo, setSelectedTranscript } = useLearningContext();
  const [video, setVideo] = useState(null);
  const [transcript, setTranscript] = useState(null);
  const [statusCounts, setStatusCounts] = useState({
    summaries: 0,
    translations: 0,
    quizzes: 0,
    chats: 0,
    notes: 0,
    bookmarks: 0,
  });
  const [progressMessage, setProgressMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isTranscriptLoading, setIsTranscriptLoading] = useState(false);
  const [isSavingManualTranscript, setIsSavingManualTranscript] = useState(false);
  const [showManualTranscript, setShowManualTranscript] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadVideoDetails() {
      try {
        const response = await fetchVideoDetails(id);
        let transcriptResponse = null;
        try {
          transcriptResponse = await fetchTranscript(response.youtubeVideoId);
        } catch {
          transcriptResponse = null;
        }
        if (isMounted) {
          setVideo(response);
          setTranscript(transcriptResponse);
          setSelectedVideo(response);
          if (transcriptResponse) {
            setSelectedTranscript(transcriptResponse);
            loadLearningStatuses(response.id, transcriptResponse.id);
          }
        }
      } catch {
        if (isMounted) {
          setError("Unable to load video details.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadVideoDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function loadLearningStatuses(videoId, transcriptId) {
    const [summaries, translations, quizzes, sessions, notes, bookmarks] = await Promise.allSettled([
      fetchSummaries({ transcriptId }),
      fetchTranslations({ transcriptId }),
      fetchQuizzes({ transcriptId }),
      fetchChatSessions(),
      fetchNotes(),
      fetchBookmarks(),
    ]);

    const pageContent = (result) => result.status === "fulfilled" && Array.isArray(result.value?.content)
      ? result.value.content
      : [];

    setStatusCounts({
      summaries: pageContent(summaries).length,
      translations: pageContent(translations).length,
      quizzes: pageContent(quizzes).length,
      chats: pageContent(sessions).filter((session) => session.transcriptId === transcriptId).length,
      notes: pageContent(notes).filter((note) => note.videoId === videoId || note.transcriptId === transcriptId).length,
      bookmarks: pageContent(bookmarks).filter((bookmark) => bookmark.videoId === videoId || bookmark.transcriptId === transcriptId).length,
    });
  }

  async function handleImportTranscript() {
    if (!video) {
      return;
    }
    setIsTranscriptLoading(true);
    setActionError("");
    setShowManualTranscript(false);
    try {
      const response = await importTranscript({ videoId: video.youtubeVideoId, language: video.language || "en" });
      setTranscript(response);
      setSelectedTranscript(response);
      loadLearningStatuses(video.id, response.id);
      notifyLearningDataChanged();
    } catch {
      setShowManualTranscript(true);
    } finally {
      setIsTranscriptLoading(false);
    }
  }

  async function handleSaveManualTranscript({ videoId, language, transcript: transcriptText }) {
    if (!video) {
      return;
    }
    setIsSavingManualTranscript(true);
    setActionError("");
    try {
      const response = await saveManualTranscript({ videoId, language, transcript: transcriptText });
      setTranscript(response);
      setSelectedTranscript(response);
      setShowManualTranscript(false);
      loadLearningStatuses(video.id, response.id);
      notifyLearningDataChanged();
    } catch (requestError) {
      setActionError(requestError.response?.data?.message ?? "Unable to save transcript. Please try again.");
    } finally {
      setIsSavingManualTranscript(false);
    }
  }

  async function markProgress(completed) {
    if (!video) {
      return;
    }
    try {
      await updateLearningProgress({ videoId: video.id, watched: true, completed });
      setProgressMessage(completed ? "Video marked as completed." : "Video marked as watched.");
      setActionError("");
      notifyLearningDataChanged();
    } catch (requestError) {
      setActionError(requestError.response?.data?.message ?? "Unable to update learning progress.");
    }
  }

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Video Details"
        description="Review stored YouTube metadata, transcript status, and learning progress."
        action={
          <Link
            to={DEFAULT_ROUTES.VIDEOS}
            className="inline-flex rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground/[0.06]"
          >
            Back to videos
          </Link>
        }
      />

      {isLoading && <div className="h-96 animate-pulse rounded-2xl bg-foreground/10" />}
      {!isLoading && error && (
        <section className="rounded-2xl border border-error/20 bg-error/10 p-5 text-sm text-error">
          {error}
        </section>
      )}
      {!isLoading && !error && video && (
        <VideoDetailsCard
          video={video}
          transcript={transcript}
          statusCounts={statusCounts}
          isTranscriptLoading={isTranscriptLoading}
          progressMessage={progressMessage}
          onImportTranscript={handleImportTranscript}
          onMarkWatched={() => markProgress(false)}
          onMarkCompleted={() => markProgress(true)}
        />
      )}
      {!isLoading && !error && video && showManualTranscript && !transcript && (
        <ManualTranscriptForm
          videoId={video.youtubeVideoId}
          language={video.language || "en"}
          onSave={handleSaveManualTranscript}
          isSaving={isSavingManualTranscript}
        />
      )}
      {actionError && (
        <section className="rounded-2xl border border-error/20 bg-error/10 p-5 text-sm text-error">
          {actionError}
        </section>
      )}
    </div>
  );
}
