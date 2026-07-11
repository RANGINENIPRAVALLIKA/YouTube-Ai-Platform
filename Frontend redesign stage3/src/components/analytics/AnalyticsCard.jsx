export function AnalyticsCard({ label, value, description, icon: Icon }) {
  return (
    <article className="glass card-hover rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-foreground/55">{label}</p>
        {Icon && (
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon size={16} aria-hidden="true" />
          </div>
        )}
      </div>
      <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
      {description && <p className="mt-2 text-sm text-foreground/50">{description}</p>}
    </article>
  );
}
