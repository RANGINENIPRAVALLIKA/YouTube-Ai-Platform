import { VideoCard } from "../video/VideoCard.jsx";
import { EmptyDashboard } from "./EmptyDashboard.jsx";

export function RecentVideos({ videos }) {
  if (!videos.length) {
    return <EmptyDashboard />;
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Recent videos</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
