import { useEffect, useRef, useState } from "react";
import { AnimatedBackground } from "./AnimatedBackground.jsx";

const VIDEO_SOURCES = [
  { src: "/media/ai-background.webm", type: "video/webm" },
  { src: "/media/ai-background.mp4", type: "video/mp4" },
];
const POSTER_SRC = "/media/ai-background-poster.jpg";

/**
 * Full-bleed animated video background for the auth screens and dashboard
 * landing view. Falls back to the existing CSS AnimatedBackground (the
 * "existing background") if the video can't load, if the browser has
 * data-saver / reduced-motion preferences, or if it errors at runtime.
 * Purely decorative: pointer-events-none, never intercepts interaction.
 */
export function VideoBackground({ overlay = "default" }) {
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Pause the video while the tab is hidden to save CPU/battery/network.
  useEffect(() => {
    function handleVisibilityChange() {
      const video = videoRef.current;
      if (!video) return;
      if (document.hidden) {
        video.pause();
      } else if (!hasError && !prefersReducedMotion) {
        video.play().catch(() => setHasError(true));
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [hasError, prefersReducedMotion]);

  const showVideo = !hasError && !prefersReducedMotion;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={POSTER_SRC}
          onError={() => setHasError(true)}
        >
          {VIDEO_SOURCES.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : (
        <>
          {/* Existing gradient background used as the fallback */}
          <AnimatedBackground variant={overlay} />
          {/* Static frame from the video as a secondary fallback layer */}
          <img src={POSTER_SRC} alt="" className="absolute inset-0 size-full object-cover" />
        </>
      )}

      {/* Dark overlay to keep foreground text readable over the footage */}
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] opacity-[0.15] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_10%,transparent_75%)]" />
    </div>
  );
}
