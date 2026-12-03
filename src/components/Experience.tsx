import { experience, site } from "@/content";
import { Btn, R } from "./ui";

export default function Experience() {
  return (
    <section className="sec" id="experience" aria-labelledby="exp-h">
      <div className="wrap exp">
        <div className="exp-l">
          <p className="lab" id="exp-h">{experience.label}</p>
          <div>
            <p className="intro">{experience.intro}</p>
            <ul className="exp-stats">
              {experience.stats.map((s) => (
                <li key={s.label}><span className="dots" aria-hidden="true">{s.n}</span><span className="sr-only">{s.n}</span><p className="lab">{s.label}</p></li>
              ))}
            </ul>
            <Btn href={site.cvPath} variant="dark">Download full CV</Btn>
          </div>
        </div>
        <div className="table">
          <div className="thead mono" aria-hidden="true"><span>No.</span><span>Period / Role</span><span>Company</span><span>Type</span></div>
          <ol>
            {experience.roles.map((r, i) => (
              <R as="li" className="row" key={r.role + r.period}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="mono">{r.period}{r.current && <span className="now"><b aria-hidden="true" />Current</span>}</p>
                  <h3>{r.role}</h3>
                  {r.points.length > 0 && <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                </div>
                <p className="co">{r.company}</p>
                <p className="mono ty">{r.type}</p>
              </R>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
