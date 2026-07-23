export default function GradientOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[10%] top-[20%] h-72 w-72 animate-float rounded-full bg-primary/15 blur-[80px]" />
      <div className="absolute right-[15%] top-[40%] h-64 w-64 animate-float-slow rounded-full bg-secondary/15 blur-[80px]" />
      <div className="absolute bottom-[10%] left-[40%] h-56 w-56 animate-float rounded-full bg-accent/10 blur-[70px] animation-delay-2000" />
    </div>
  );
}
