export function VideoMetadata({ label, value }) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-foreground/45">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-foreground">{value || "Not provided"}</dd>
    </div>
  );
}
