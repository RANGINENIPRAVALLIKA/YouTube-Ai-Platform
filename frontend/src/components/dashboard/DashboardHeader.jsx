export function DashboardHeader({ title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gradient">Workspace</p>
        <h1 className="mt-2 font-display text-4xl italic tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/62">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}
