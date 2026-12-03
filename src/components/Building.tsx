import { building } from "@/content";
import { R } from "./ui";

export default function Building() {
  return (
    <section className="build" id="building" aria-labelledby="build-h">
      <div className="build-l">
        <div>
          <p className="lab">{building.label}</p>
          <R className="copy">
            <p className="lead" style={{ marginTop: 40 }}>{building.body}</p>
            <p>{building.aside}</p>
          </R>
        </div>
        <R>
          <p className="mono" style={{ marginBottom: 12 }}>Roadmap</p>
          <ol className="road">
            {building.roadmap.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span><span>{s}</span></li>)}
          </ol>
          {building.link && <a className="follow lab" href={building.link} rel="noopener">Follow progress →</a>}
        </R>
      </div>
      <div className="build-r">
        <span className="tag"><b aria-hidden="true" />{building.status}</span>
        <div>
          <p className="mono" style={{ marginBottom: 16 }}>Now building</p>
          <h2 id="build-h">{building.title}</h2>
        </div>
      </div>
    </section>
  );
}
