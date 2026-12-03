import { skills } from "@/content";
import { R } from "./ui";

export default function Skills() {
  return (
    <section className="sec" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <div className="sec-head">
          <p className="lab">{skills.label}</p>
          <R><h2 id="skills-h" className="skills-title">{skills.title}</h2></R>
        </div>
        <div className="skills-grid">
          {skills.groups.map((g) => (
            <R key={g.group}>
              <h3>{g.group}</h3>
              <p>{g.what}</p>
              <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
}
