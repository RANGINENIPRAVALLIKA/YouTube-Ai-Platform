import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader.jsx";
import { ManualTranscriptForm } from "../../components/video/ManualTranscriptForm.jsx";
import { VideoImportForm } from "../../components/video/VideoImportForm.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { importTranscript, saveManualTranscript } from "../../services/transcriptService.js";
import { importVideo } from "../../services/youtubeService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";

export function ImportVideoPage() {
  const navigate = useNavigate();
  const { setSelectedVideo, setSelectedTranscript } = useLearningContext();
  const [isLoading, setIsLoading] = useState(false);
  const [isSavingTranscript, setIsSavingTranscript] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pendingVideo, setPendingVideo] = useState(null);

  async function handleImport(payload) {
    setIsLoading(true);
    setError("");
    setSuccess("");
    setPendingVideo(null);

    try {
      const video = await importVideo(payload);
      setSelectedVideo(video);
      try {
        const transcript = await importTranscript({
          videoId: video.youtubeVideoId,
          language: video.language || "en",
        });
        setSelectedTranscript(transcript);
        notifyLearningDataChanged();
        setSuccess("Video and transcript imported successfully.");
        navigate(`/videos/${video.id}`);
      } catch {
        setPendingVideo(video);
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ??
          "Unable to import this video. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSaveManualTranscript({ videoId, language, transcript }) {
    if (!pendingVideo) {
      return;
    }

    setIsSavingTranscript(true);
    setError("");

    try {
      const savedTranscript = await saveManualTranscript({ videoId, language, transcript });
      setSelectedTranscript(savedTranscript);
      notifyLearningDataChanged();
      navigate(`/videos/${pendingVideo.id}`);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ??
          "Unable to save transcript. Please try again.",
      );
    } finally {
      setIsSavingTranscript(false);
    }
  }

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Import Video"
        description="Paste a YouTube video URL. The backend validates the URL and stores available metadata."
      />
      {!pendingVideo && (
        <VideoImportForm
          onSubmit={handleImport}
          isLoading={isLoading}
          error={error}
          success={success}
        />
      )}
      {pendingVideo && (
        <ManualTranscriptForm
          videoId={pendingVideo.youtubeVideoId}
          language={pendingVideo.language || "en"}
          onSave={handleSaveManualTranscript}
          isSaving={isSavingTranscript}
        />
      )}
      {pendingVideo && error && (
        <section className="rounded-2xl border border-error/20 bg-error/10 p-5 text-sm text-error">
          {error}
        </section>
      )}
    </div>
  );
}
