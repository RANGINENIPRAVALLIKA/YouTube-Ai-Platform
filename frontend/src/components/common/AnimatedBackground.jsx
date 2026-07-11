/**
 * Ambient decorative background used behind auth screens and the app shell.
 * Fixed, pointer-events-none, and purely visual — it never intercepts
 * interaction or affects layout of real content.
 */
export function AnimatedBackground({ variant = "default" }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
      aria-hidden="true"
    >
      {/* Fine grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] opacity-[0.35] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_10%,transparent_75%)]" />

      {/* Aurora blobs */}
      <div className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[120px] animate-float" />
      <div className="absolute top-1/3 -right-24 h-[24rem] w-[24rem] rounded-full bg-secondary/20 blur-[120px] animate-float-slow animation-delay-2000" />
      {variant === "default" && (
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-primary/10 blur-[100px] animate-float animation-delay-3000" />
      )}

      {/* Vignette to keep content readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />
    </div>
  );
}
