import { Mail, ShieldCheck, UserRound } from "lucide-react";

export function ProfileCard({ user }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <UserRound size={26} aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-foreground">{user?.fullName ?? "Learner"}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/60">
            <Mail size={14} aria-hidden="true" />
            {user?.email ?? "No email available"}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-background px-3 py-1 text-foreground/60">{user?.role ?? "USER"}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-success">
          <ShieldCheck size={13} aria-hidden="true" />
          {user?.enabled === false ? "Disabled" : "Active"}
        </span>
      </div>
    </section>
  );
}
