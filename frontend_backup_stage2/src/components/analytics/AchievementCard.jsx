export function AchievementCard({ title, unlocked }) {
  return (
    <article className={`rounded-2xl border p-4 ${unlocked ? "border-success/30 bg-success/10" : "border-border bg-surface"}`}>
      <p className="font-medium text-foreground">{title}</p>
      <p className="mt-1 text-sm text-foreground/55">{unlocked ? "Unlocked from backend activity" : "Keep learning to unlock"}</p>
    </article>
  );
}
