export default function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute -top-1/4 left-1/4 h-[600px] w-[600px] animate-aurora-1 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-1/4 h-[500px] w-[500px] animate-aurora-2 rounded-full bg-secondary/20 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] animate-float-slow rounded-full bg-accent/10 blur-[100px]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--color-border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--color-border)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
