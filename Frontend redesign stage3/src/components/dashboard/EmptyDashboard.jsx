import { Link } from "react-router-dom";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";

export function EmptyDashboard() {
  return (
    <section className="glass rounded-2xl border-dashed p-8 text-center">
      <h2 className="text-lg font-semibold text-foreground">No videos imported yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground/58">
        Start by importing a YouTube video. Recent videos are shown here after
        successful imports.
      </p>
      <Link to={DEFAULT_ROUTES.IMPORT_VIDEO} className="btn-primary mt-5 inline-flex">
        Import video
      </Link>
    </section>
  );
}
