import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Hop as Home, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found — YouTube AI Platform";
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <div className="text-gradient text-8xl font-bold">404</div>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-foreground/50">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary mt-6">
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
