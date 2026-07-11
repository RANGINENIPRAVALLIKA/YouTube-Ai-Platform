export function AnalyticsCard({ label, value, description, icon: Icon }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-foreground/55">{label}</p>
        {Icon && <Icon size={18} className="text-primary" aria-hidden="true" />}
      </div>
      <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
      {description && <p className="mt-2 text-sm text-foreground/50">{description}</p>}
    </article>
  );
}
