import { Link } from "react-router-dom";

export function QuickActionCard({ title, description, icon: Icon, to, disabled }) {
  const content = (
    <>
      <div className="flex size-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
        <Icon size={19} aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-foreground/55">{description}</p>
      </div>
    </>
  );

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        className="flex w-full items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-left opacity-60"
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={to}
      className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 transition hover:-translate-y-0.5 hover:shadow-soft focus:outline-none focus:ring-4 focus:ring-primary/15"
    >
      {content}
    </Link>
  );
}
