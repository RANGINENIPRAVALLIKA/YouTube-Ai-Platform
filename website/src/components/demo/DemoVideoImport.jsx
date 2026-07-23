import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Route as Youtube, Link2, Loader as Loader2, CircleCheck as CheckCircle2 } from "lucide-react";

export default function DemoVideoImport() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("idle");

  const handleImport = () => {
    if (!url.trim()) return;
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1800);
  };

  return (
    <div className="max-w-xl">
      <h3 className="text-lg font-bold">Import a YouTube Video</h3>
      <p className="mt-1 text-sm text-foreground/40">Paste a YouTube URL to fetch metadata and add it to your library</p>

      <div className="mt-5 flex gap-2">
        <div className="relative flex-1">
          <Link2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/30" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full rounded-xl border border-border bg-background/60 py-3 pl-11 pr-4 text-sm outline-none transition-all duration-300 placeholder:text-foreground/30 focus:border-primary/60 focus:ring-4 focus:ring-primary/15"
          />
        </div>
        <button
          onClick={handleImport}
          disabled={status === "loading" || !url.trim()}
          className="btn-primary whitespace-nowrap"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Importing
            </>
          ) : (
            <>
              <Youtube className="h-4 w-4" />
              Import
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-xs text-foreground/30">
        Try it: paste any YouTube URL. This demo simulates the metadata fetch via YouTube Data API v3.
      </p>

      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 glass-light rounded-xl p-4"
          >
            <div className="flex items-center gap-2 text-success">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-semibold">Video imported successfully</span>
            </div>
            <div className="mt-3 flex gap-3">
              <div className="h-20 w-32 flex-shrink-0 rounded-lg bg-gradient-accent opacity-30" />
              <div>
                <div className="text-sm font-medium">Neural Networks Explained</div>
                <div className="text-xs text-foreground/40">3Blue1Brown · 19:13</div>
                <div className="mt-1.5 text-xs text-primary">Transcript available · Ready for AI features</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
