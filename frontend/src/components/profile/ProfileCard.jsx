import { Mail, ShieldCheck, UserRound } from "lucide-react";

export function ProfileCard({ user }) {
  return (
    <section className="glass relative overflow-hidden rounded-2xl p-6">
      <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-primary/15 blur-[80px]" />
      <div className="relative flex items-center gap-4">
        <div className="relative grid size-14 place-items-center rounded-2xl bg-gradient-accent text-white shadow-glow">
          <UserRound size={26} aria-hidden="true" />
        </div>
        <div>
          <h1 className="font-display text-2xl italic text-foreground">{user?.fullName ?? "Learner"}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-foreground/60">
            <Mail size={14} aria-hidden="true" />
            {user?.email ?? "No email available"}
          </p>
        </div>
      </div>
      <div className="relative mt-5 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-background/60 px-3 py-1 text-foreground/60">{user?.role ?? "USER"}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-success">
          <ShieldCheck size={13} aria-hidden="true" />
          {user?.enabled === false ? "Disabled" : "Active"}
        </span>
      </div>
    </section>
  );
}
