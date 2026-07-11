import { Link } from "react-router-dom";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";

export function NotFoundPage() {
  return (
    <main className="grid min-h-[60vh] place-items-center">
      <section className="max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Page not found</h1>
        <p className="mt-2 text-sm text-foreground/60">The page you are looking for is not available in this workspace.</p>
        <Link to={DEFAULT_ROUTES.DASHBOARD} className="mt-5 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white">
          Back to dashboard
        </Link>
      </section>
    </main>
  );
}
