import Image from "next/image";
import { hero } from "@/content";
import meHero from "@/assets/me-hero.jpg";
import { Btn, Split } from "./ui";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">{hero.eyebrow}</p>
        <Split as="h1" text={hero.line1} />
        <div className="hero-meta lab">{hero.meta.map((m) => <p key={m}>{m}</p>)}</div>

        <div className="stage">
          <div className="side">
            <p className="lab">{hero.left.title}</p>
            <p className="mono">{hero.left.sub}</p>
          </div>
          <div className="portrait">
            <Image src={meHero} alt="Portrait of Abdulrahim Yousuf" priority placeholder="blur" sizes="(max-width: 900px) 80vw, 560px" />
          </div>
          <div className="side r">
            <p className="lab">{hero.right.title}</p>
            <p className="mono">{hero.right.sub}</p>
          </div>
        </div>

        <Split text={hero.line2} className="big" delay={400} onView />
        <p className="body" data-r="">{hero.body}</p>
        <div className="ctas" data-r="">
          <Btn href="/#work">View selected work</Btn>
          <Btn href="/#contact" variant="dark">Let&apos;s work together</Btn>
        </div>
        <div className="hero-foot mono">
          <p>{hero.foot[0]}</p>
          <span className="pill"><b aria-hidden="true" />{hero.foot[1]}</span>
          <p>{hero.foot[2]}</p>
        </div>
      </div>
    </section>
  );
}
