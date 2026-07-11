export function SettingsSection({ title, description, children }) {
  return (
    <section className="glass rounded-2xl p-5">
      <div className="mb-4">
        <h2 className="font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-foreground/55">{description}</p>}
      </div>
      {children}
    </section>
  );
}
