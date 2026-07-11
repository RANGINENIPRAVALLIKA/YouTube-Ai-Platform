import { extractKeyPoints } from "../../utils/text.utils.js";

export function KeyPointsCard({ text }) {
  const points = extractKeyPoints(text);

  return (
    <aside className="glass rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-foreground">Key points</h3>
      {points.length === 0 ? (
        <p className="mt-3 text-sm text-foreground/55">
          Key points are extracted when the generated summary contains structured sections.
        </p>
      ) : (
        <ul className="mt-3 space-y-2 text-sm text-foreground/68">
          {points.map((point) => (
            <li key={point} className="rounded-xl bg-foreground/[0.04] p-3 transition-colors hover:bg-foreground/[0.07]">
              {point}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
