import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, site } from "@/content";
import { shots } from "@/assets/shots";
import Art from "@/components/Art";
import Closing from "@/components/Closing";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Btn, R, Split } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} — Case study · ${site.name}`,
    description: `${c.problem} ${c.result}`,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: `${c.name} — Case study`, description: c.desc, url: `/work/${c.slug}` },
  };
}

const tones = ["t1", "t2", "t3", "t4", "t1"];

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = caseStudies[i];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const imgs = shots[c.slug] ?? [];

  const facts = [
    ["Client", c.client],
    ["Period", c.period],
    ["Type", c.kind],
    ["Status", c.href ? "Live" : c.status ?? "—"],
  ];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="cs-hero">
          <div className="wrap">
            <div className="cs-crumbs mono">
              <Link href="/#work">← All work</Link>
              <span>Case study — {c.index} / {String(caseStudies.length).padStart(2, "0")}</span>
            </div>
            <Split as="h1" text={c.name} />
            <dl className="cs-facts">
              {facts.map(([k, v]) => (
                <div key={k}><dt className="mono">{k}</dt><dd className="lab">{v}</dd></div>
              ))}
            </dl>
            <div className="ctas">
              {c.href ? <Btn href={c.href} external>Visit live site</Btn> : null}
              <Btn href="/#contact" variant={c.href ? "ghost" : undefined}>Work with me</Btn>
            </div>
          </div>
        </section>

        <section className="wrap cs-media">
          {imgs.length ? (
            <figure className="frame">
              <div className="frame-bar" aria-hidden="true"><i /><i /><i /><span>{c.href?.replace(/^https?:\/\//, "")}</span></div>
              <Image src={imgs[0].src} alt={`${c.name} — ${imgs[0].caption}`} placeholder="blur" priority sizes="(max-width: 1440px) 92vw, 1300px" />
              <figcaption className="mono">Fig. 01 — {imgs[0].caption}</figcaption>
            </figure>
          ) : (
            <figure className={`cs-tile ${tones[i]}`}>
              <Art kind={c.art} />
              <figcaption className="mono">{c.status ?? "Illustration"}</figcaption>
            </figure>
          )}
        </section>

        <section className="sec wrap cs-body" aria-label="Case study details">
          <R className="cs-row">
            <p className="lab">(01) — The problem</p>
            <p className="cs-lead">{c.problem}</p>
          </R>
          <R className="cs-row">
            <p className="lab">(02) — My role</p>
            <ul className="cs-list">{c.role.map((r) => <li key={r}>{r}</li>)}</ul>
          </R>
          <R className="cs-row">
            <p className="lab">(03) — Stack</p>
            <ul className="chips cs-chips">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </R>
          <R className="cs-row">
            <p className="lab">(04) — Result</p>
            <p className="cs-result"><i aria-hidden="true" />{c.result}</p>
          </R>
          {imgs.slice(1).map((im, k) => (
            <R className="cs-row" key={im.caption}>
              <p className="lab">Fig. 0{k + 2}</p>
              <figure className="frame small">
                <Image src={im.src} alt={`${c.name} — ${im.caption}`} placeholder="blur" sizes="(max-width: 900px) 92vw, 70vw" />
                <figcaption className="mono">{im.caption}</figcaption>
              </figure>
            </R>
          ))}
        </section>

        <Link href={`/work/${next.slug}`} className="cs-next">
          <div className="wrap">
            <p className="mono">Next project — {next.index}</p>
            <p className="cs-next-name">{next.name} <span aria-hidden="true">→</span></p>
            <p className="lab">{next.kind}</p>
          </div>
        </Link>
      </main>
      <Closing />
      <Reveal />
    </>
  );
}
