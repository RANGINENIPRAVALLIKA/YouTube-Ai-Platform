import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader.jsx";
import { EmptyVideoState } from "../../components/video/EmptyVideoState.jsx";
import { LoadingVideoGrid } from "../../components/video/LoadingVideoGrid.jsx";
import { VideoGrid } from "../../components/video/VideoGrid.jsx";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";
import { fetchVideos, searchVideos } from "../../services/youtubeService.js";

export function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadVideos() {
      try {
        const response = await fetchVideos({ page: 0, size: 12 });
        if (isMounted) {
          setVideos(response.content ?? []);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load videos right now.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = query.trim()
        ? await searchVideos({ query: query.trim(), page: 0, size: 12 })
        : await fetchVideos({ page: 0, size: 12 });
      setVideos(response.content ?? []);
    } catch {
      setError("Unable to search videos right now.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Videos"
        description="Browse the YouTube videos you have imported into your learning workspace."
        action={
          <Link
            to={DEFAULT_ROUTES.IMPORT_VIDEO}
            className="inline-flex rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90"
          >
            Import video
          </Link>
        }
      />

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search videos"
          className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary"
        />
        <button className="rounded-xl border border-border px-4 py-3 text-sm font-medium">
          Search
        </button>
      </form>

      {isLoading && <LoadingVideoGrid />}
      {!isLoading && error && (
        <section className="rounded-2xl border border-error/20 bg-error/10 p-5 text-sm text-error">
          {error}
        </section>
      )}
      {!isLoading && !error && videos.length === 0 && <EmptyVideoState />}
      {!isLoading && !error && videos.length > 0 && <VideoGrid videos={videos} />}
    </div>
  );
}
