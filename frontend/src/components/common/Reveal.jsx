import { useInView } from "../../hooks/useInView.js";

/**
 * Wraps any content and fades/slides it in once it scrolls into view.
 * Purely presentational — does not affect the logic of whatever it wraps.
 *
 * <Reveal delay={100}><StatsCard {...stat} /></Reveal>
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className = "" }) {
  const [ref, isInView] = useInView();

  return (
    <Tag
      ref={ref}
      className={["reveal", isInView ? "is-visible" : "", className].filter(Boolean).join(" ")}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
