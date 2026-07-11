import { Link } from "react-router-dom";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";

export function EmptyDashboard() {
  return (
    <section className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <h2 className="text-lg font-semibold text-foreground">No videos imported yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground/58">
        Start by importing a YouTube video. Recent videos are shown here after
        successful imports.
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
