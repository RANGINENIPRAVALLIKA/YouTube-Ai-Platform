export function SocialDivider({ label = "Secure account access" }) {
  return (
    <div className="my-6 flex items-center gap-3" aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
      <span className="text-xs font-medium uppercase tracking-wide text-foreground/45">
        {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
    </div>
  );
}
