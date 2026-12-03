import Link from "next/link";
import { site } from "@/content";
import MobileMenu from "./MobileMenu";
import { Btn } from "./ui";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="logo" href="/" aria-label={`${site.name}, home`}>{site.wordmark}</Link>
        <nav className="nav-links" aria-label="Sections">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="/#experience">Experience</a>
          <a href="/#contact">Contact</a>
        </nav>
        <div className="nav-r">
          <span className="avail"><b aria-hidden="true" />{site.availability}</span>
          <span className="nav-cta"><Btn href="/#contact">Let&apos;s talk</Btn></span>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
