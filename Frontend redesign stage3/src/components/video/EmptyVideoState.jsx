import { Link } from "react-router-dom";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";

export function EmptyVideoState() {
  return (
    <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <h2 className="text-lg font-semibold text-foreground">Your video library is empty</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground/58">
        Import your first YouTube video to begin building transcripts, summaries,
        quizzes, notes, and bookmarks.
      </p>
      <Link
        to={DEFAULT_ROUTES.IMPORT_VIDEO}
        className="mt-5 inline-flex rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90"
      >
        Import video
      </Link>
    </section>
  );
}
