import { availability, links } from "@/content";
import { Btn, Split } from "./ui";

export default function Availability() {
  return (
    <section className="availability" id="contact" aria-label="Availability and contact">
      <div className="wrap">
        <div className="av-top lab"><p>{availability.label}</p><p>{availability.mid}</p><p>{availability.right}</p></div>
        <Split text={availability.title} onView />
        <p className="body" data-r="">{availability.body}</p>
        <ul className="pills">{availability.pills.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="convo">
          <h3>{availability.cta}</h3>
          <div className="convo-btns">
            <Btn href={links.whatsapp.href} external>Message on WhatsApp</Btn>
            {links.email && <Btn href={`mailto:${links.email}`} variant="ghost">Email me</Btn>}
          </div>
        </div>
        <p className="mono av-note">{availability.note}</p>
      </div>
    </section>
  );
}
