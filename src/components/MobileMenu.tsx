"use client";
import { useEffect, useRef, useState } from "react";
import { links, site } from "@/content";

const items = [
  ["/#work", "Work"],
  ["/#about", "About"],
  ["/#experience", "Experience"],
  ["/#contact", "Contact"],
] as const;

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      btn.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={btn} className={`burger${open ? " x" : ""}`} type="button" aria-expanded={open} aria-controls="mmenu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
      <div id="mmenu" className={`mmenu${open ? " open" : ""}`} hidden={!open}>
        <nav aria-label="Menu">
          {items.map(([href, label], i) => (
            <a key={href} ref={i === 0 ? first : undefined} href={href} onClick={() => setOpen(false)} style={{ animationDelay: `${0.08 + i * 0.05}s` }}>
              <span className="mono">0{i + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="mmenu-foot">
          <a className="lab" href={links.whatsapp.href} rel="noopener">WhatsApp {links.whatsapp.label}</a>
          <p className="mono">{site.location} · {site.availability}</p>
          <div className="mmenu-social lab">
            <a href={links.linkedin.href} rel="noopener">LinkedIn</a>
            <a href={links.github.href} rel="noopener">GitHub</a>
            <a href={site.cvPath}>CV</a>
          </div>
        </div>
      </div>
    </>
  );
}
