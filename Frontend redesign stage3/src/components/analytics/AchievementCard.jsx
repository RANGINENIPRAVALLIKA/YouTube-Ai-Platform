import { Award } from "lucide-react";

export function AchievementCard({ title, unlocked }) {
  return (
    <article
      className={[
        "rounded-2xl border p-4 transition-all duration-300",
        unlocked ? "border-success/30 bg-success/10 shadow-glow" : "glass opacity-80",
      ].join(" ")}
    >
      <div className="mb-2 flex items-center gap-2">
        <Award size={16} className={unlocked ? "text-success" : "text-foreground/40"} aria-hidden="true" />
        <p className="font-medium text-foreground">{title}</p>
      </div>
      <p className="text-sm text-foreground/55">{unlocked ? "Unlocked from backend activity" : "Keep learning to unlock"}</p>
    </article>
  );
}
