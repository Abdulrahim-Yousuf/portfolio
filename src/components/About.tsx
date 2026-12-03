import type { CSSProperties } from "react";
import Image from "next/image";
import { about, site, testRun } from "@/content";
import { R } from "./ui";
import meBlue from "@/assets/me-blue.jpg";

export default function About() {
  return (
    <section className="sec about" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="lab">{about.label}</p><p className="mono">{about.sub}</p></div>
          <R>
            <h2 id="about-h">{about.headStrong} <span className="s">{about.headSoft}</span></h2>
            <div className="ref lab">{about.ref.map((r) => <p key={r}>{r}</p>)}</div>
          </R>
        </div>
        <div className="about-body">
          <R>
            <div className="photo"><Image src={meBlue} alt="Abdulrahim Yousuf" placeholder="blur" sizes="(max-width: 900px) 90vw, 30vw" /></div>
            <p className="lab badge-cap">{site.fullName}</p>
            <p className="mono">Senior QA · Full-stack</p>
          </R>
          <R className="term-fig">
            <div className="term" role="img" aria-label={`Test run: ${testRun.assertions.length} assertions about my work, all passing`}>
              <div className="bar" aria-hidden="true"><i /><i /><i /><span>{testRun.command}</span></div>
              <ol aria-hidden="true">
                {testRun.assertions.map((a, i) => (
                  <li key={a.text} style={{ "--i": i } as CSSProperties}>
                    <span className="ok">✓</span><span>{a.text}</span><span className="ms">{a.meta}</span>
                  </li>
                ))}
              </ol>
              <p className="sum" aria-hidden="true"><b>{testRun.assertions.length} passed</b> · 0 failed · 0 flaky</p>
            </div>
            <p className="mono badge-cap">Fig. 01 — abdulrahim.spec.ts</p>
          </R>
          <R className="about-copy">
            <p className="lead">{about.lead}</p>
            {about.body.map((t) => <p key={t}>{t}</p>)}
          </R>
        </div>
        <ul className="stats">
          {about.stats.map((s, i) => (
            <R as="li" key={s.label}>
              <p className="mono">({String(i + 1).padStart(2, "0")})</p>
              <span className="dots" aria-hidden="true">{s.n}</span>
              <span className="sr-only">{s.n}</span>
              <p className="lab">{s.label}</p>
            </R>
          ))}
        </ul>
      </div>
    </section>
  );
}
