export function SettingsSection({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-foreground/55">{description}</p>}
      </div>
      {children}
    </section>
  );
}
