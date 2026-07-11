import { Link } from "react-router-dom";
import { Clock, Radio } from "lucide-react";
import { formatDate, formatDuration } from "../../utils/video.utils.js";
import { VideoThumbnail } from "./VideoThumbnail.jsx";

export function VideoCard({ video }) {
  return (
    <Link
      to={`/videos/${video.id}`}
      className="group rounded-2xl border border-border bg-surface p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft focus:outline-none focus:ring-4 focus:ring-primary/15"
    >
      <VideoThumbnail src={video.thumbnailUrl} title={video.title} />
      <div className="p-2">
        <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-foreground group-hover:text-primary">
          {video.title || "Untitled video"}
        </h3>
        <p className="mt-1 text-xs text-foreground/55">
          {video.channelName || "Channel not provided"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-foreground/55">
          <span className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.06] px-2 py-1">
            <Clock size={13} aria-hidden="true" />
            {formatDuration(video.duration)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-success">
            <Radio size={13} aria-hidden="true" />
            Imported
          </span>
        </div>
        <p className="mt-3 text-xs text-foreground/45">
          Imported {formatDate(video.createdAt)}
        </p>
      </div>
    </Link>
  );
}
