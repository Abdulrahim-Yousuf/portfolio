import { closing, links, site } from "@/content";
import Image from "next/image";
import { Btn, Split } from "./ui";
import meHero from "@/assets/me-hero.jpg";

export default function Closing() {
  const contactLine = links.email ? { href: `mailto:${links.email}`, text: links.email } : { href: links.linkedin.href, text: "Connect on LinkedIn" };
  return (
    <footer className="closing">
      <div className="wrap">
        <p className="kick">{closing.kicker}</p>
        <Split text={closing.title} onView />
        <p className="body">{closing.body}</p>
        <div className="ctas">
          <Btn href={links.whatsapp.href} external>Let&apos;s work together</Btn>
          <Btn href="/#work" variant="ghost">View selected work</Btn>
        </div>
        <a className="mail" href={contactLine.href} rel="noopener">{contactLine.text}</a>

        <div className="foot">
          <div>
            <p className="mono">Contact</p>
            {links.email && <p className="lab"><a href={`mailto:${links.email}`}>{links.email}</a></p>}
            <p className="lab"><a href={links.whatsapp.href} rel="noopener">WhatsApp {links.whatsapp.label}</a></p>
            <p className="lab" style={{ marginTop: 8 }}>{site.location} · Remote</p>
            <p className="blurb">{closing.blurb}</p>
          </div>
          <div className="foot-photo"><Image src={meHero} alt="" sizes="260px" /></div>
          <div className="foot-cols">
            <div>
              <p className="mono">Navigate</p>
              <ul><li><a href="/#work">Work</a></li><li><a href="/#about">About</a></li><li><a href="/#experience">Experience</a></li><li><a href="/#contact">Contact</a></li></ul>
            </div>
            <div className="social">
              <p className="mono">Social</p>
              <ul>
                <li><a href={links.linkedin.href} rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>LinkedIn</a></li>
                <li><a href={links.github.href} rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>GitHub</a></li>
                <li><a href={links.x.href} rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/></svg>X</a></li>
                <li><a href={site.cvPath}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>CV (PDF)</a></li>
              </ul>
            </div>
          </div>
        </div>
        <p className="wordmark" aria-hidden="true">{site.wordmark}</p>
        <div className="base mono">
          <span>© {new Date().getFullYear()} {site.fullName}</span>
          <span>Made in Muscat.</span>
          <a href="/#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
