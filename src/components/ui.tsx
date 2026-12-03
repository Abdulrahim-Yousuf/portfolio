import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Button with the rolling-label hover. */
export function Btn({ href, children, variant, external }: { href: string; children: string; variant?: "dark" | "ghost"; external?: boolean }) {
  return (
    <a className={`b${variant ? ` ${variant}` : ""}`} href={href} {...(external ? { rel: "noopener" } : {})}>
      <i aria-hidden="true" />
      <span className="roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  );
}

/** Heading whose letters blur in. `onView` waits until it scrolls into view. */
export function Split({ text, as: Tag = "h2", className = "", delay = 0, onView = false }: { text: string; as?: "h1" | "h2"; className?: string; delay?: number; onView?: boolean }) {
  let i = 0;
  return (
    <Tag className={`split${onView ? " wait" : ""} ${className}`} aria-label={text} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {text.split(" ").map((word, wi, all) => (
        <Fragment key={wi}>
          <span className="w" aria-hidden="true">
            {[...word].map((ch) => (
              <span className="l" key={i} style={{ "--i": i++ } as CSSProperties}>{ch}</span>
            ))}
          </span>
          {wi < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

export function R({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" | "article" }) {
  return <Tag data-r="" className={className}>{children}</Tag>;
}
