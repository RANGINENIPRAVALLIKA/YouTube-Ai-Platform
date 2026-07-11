import { extractKeyPoints } from "../../utils/text.utils.js";

export function KeyPointsCard({ text }) {
  const points = extractKeyPoints(text);

  return (
    <aside className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-foreground">Key points</h3>
      {points.length === 0 ? (
        <p className="mt-3 text-sm text-foreground/55">
          Key points are extracted when the generated summary contains structured sections.
        </p>
      ) : (
        <ul className="mt-3 space-y-2 text-sm text-foreground/68">
          {points.map((point) => (
            <li key={point} className="rounded-xl bg-foreground/[0.04] p-3">
              {point}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
