import { formatDate, formatDuration } from "../../utils/video.utils.js";
import { VideoMetadata } from "./VideoMetadata.jsx";
import { VideoThumbnail } from "./VideoThumbnail.jsx";

export function VideoDetailsCard({
  video,
  transcript,
  statusCounts,
  isTranscriptLoading,
  progressMessage,
  onImportTranscript,
  onMarkWatched,
  onMarkCompleted,
}) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]">
        <VideoThumbnail src={video.thumbnailUrl} title={video.title} />
        <div>
          <p className="text-sm font-medium text-primary">{video.channelName || "Channel not provided"}</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            {video.title || "Untitled video"}
          </h1>
          <p className="mt-4 line-clamp-6 text-sm leading-6 text-foreground/62">
            {video.description || "No description provided by the API."}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <VideoMetadata label="Duration" value={formatDuration(video.duration)} />
        <VideoMetadata label="Published" value={formatDate(video.publishedAt)} />
        <VideoMetadata label="Imported" value={formatDate(video.createdAt)} />
        <VideoMetadata label="Language" value={video.language} />
        <VideoMetadata label="Category" value={video.category} />
        <VideoMetadata label="Transcript" value={transcript ? transcript.status : "Not imported"} />
        <VideoMetadata label="Summaries" value={statusCounts?.summaries ?? 0} />
        <VideoMetadata label="Translations" value={statusCounts?.translations ?? 0} />
        <VideoMetadata label="Quizzes" value={statusCounts?.quizzes ?? 0} />
        <VideoMetadata label="AI chats" value={statusCounts?.chats ?? 0} />
        <VideoMetadata label="Notes" value={statusCounts?.notes ?? 0} />
        <VideoMetadata label="Bookmarks" value={statusCounts?.bookmarks ?? 0} />
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onImportTranscript}
          disabled={Boolean(transcript) || isTranscriptLoading}
          className="rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition hover:bg-foreground/[0.06] disabled:opacity-60"
        >
          {isTranscriptLoading ? "Importing transcript..." : transcript ? "Transcript imported" : "Import transcript"}
        </button>
        <button type="button" onClick={onMarkWatched} className="rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition hover:bg-foreground/[0.06]">
          Mark watched
        </button>
        <button type="button" onClick={onMarkCompleted} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90">
          Mark completed
        </button>
      </div>
      {progressMessage && <p className="mt-3 text-sm text-success">{progressMessage}</p>}
      {transcript && (
        <section className="mt-6 rounded-2xl border border-border bg-background p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-base font-semibold text-foreground">Transcript</h2>
            <p className="text-xs text-foreground/55">Transcript ID: {transcript.id}</p>
          </div>
          <p className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap text-sm leading-6 text-foreground/70">
            {transcript.transcriptText}
          </p>
        </section>
      )}
    </article>
  );
}
