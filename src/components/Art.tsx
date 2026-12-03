import type { CaseStudy } from "@/content";

/** Drawn tile for projects without a screenshot. */
export default function Art({ kind }: { kind: CaseStudy["art"] }) {
  if (kind === "checks") return <div className="art art-checks" aria-hidden="true">{Array.from({ length: 16 }, (_, k) => <span key={k}>{k === 6 ? "✗" : "✓"}</span>)}</div>;
  if (kind === "plus") return <div className="art art-plus" aria-hidden="true" />;
  if (kind === "bars") return <div className="art art-bars" aria-hidden="true">{[28, 42, 56, 72, 90].map((h) => <span key={h} style={{ height: `${h}%` }} />)}</div>;
  if (kind === "grid") return <div className="art art-grid" aria-hidden="true">{Array.from({ length: 9 }, (_, k) => <span key={k} />)}</div>;
  return <div className="art art-type" aria-hidden="true">EN · ع</div>;
}
