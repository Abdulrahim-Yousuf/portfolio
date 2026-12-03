"use client";
import { useEffect } from "react";

/** Adds .in to [data-r] elements and starts paused letter animations as they scroll into view. */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          e.target.classList.remove("wait");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-r], .split.wait").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
