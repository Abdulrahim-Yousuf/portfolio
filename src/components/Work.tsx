import Image from "next/image";
import Link from "next/link";
import { caseStudies, work } from "@/content";
import { shots } from "@/assets/shots";
import Art from "./Art";
import { Btn, R } from "./ui";

const tones = ["t1", "t2", "t3", "t4", "t1"];

export default function Work() {
  const featured = caseStudies.slice(0, 4);
  return (
    <section className="sec work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <R><h2 className="giant" id="work-h">{work.title}</h2></R>
        <R className="work-top">
          <p className="lab">{work.label}</p>
          <h3>{work.sub}</h3>
        </R>
        <R><p className="intro">{work.intro}</p></R>
        <div className="cards">
          {featured.map((p, i) => {
            const shot = shots[p.slug]?.[0];
            return (
              <R as="article" className="card" key={p.slug}>
                <Link href={`/work/${p.slug}`} className="card-link" aria-label={`${p.name} — read the case study`}>
                  <div className={`tile ${shot ? "has-shot" : tones[i]}`}>
                    <span className="no">{p.index}</span>
                    <span className="view lab">View case study</span>
                    {shot ? <Image src={shot.src} alt="" placeholder="blur" sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 24vw" /> : <Art kind={p.art} />}
                  </div>
                  <h3>{p.name}</h3>
                </Link>
                <p className="mono kind">{p.kind}</p>
                <p className="desc">{p.desc}</p>
                <p className="res"><i aria-hidden="true" />{p.result}</p>
              </R>
            );
          })}
        </div>
        {work.more.length > 0 && <div className="more">
          {work.more.map((m) => {
            const inner = (
              <>
                <div className="top mono"><span>{m.index}</span><span>{m.cat}</span></div>
                <h3><i aria-hidden="true" />{m.name}</h3>
                <p className="mono meta">{m.meta}</p>
              </>
            );
            if (m.slug) return <Link key={m.name} href={`/work/${m.slug}`}>{inner}</Link>;
            if (m.href) return <a key={m.name} href={m.href} rel="noopener">{inner}</a>;
            return <div className="cell" key={m.name}>{inner}</div>;
          })}
        </div>}
        <div className="work-foot">
          <p className="lab">{String(caseStudies.length + work.more.length).padStart(2, "0")} projects / 2022 — 2026</p>
          <Btn href="/#contact" variant="dark">Hire me</Btn>
        </div>
      </div>
    </section>
  );
}
