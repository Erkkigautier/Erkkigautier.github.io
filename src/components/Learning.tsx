import { ccnaPath, certs, community, education } from '../data/profile';
import { Section } from './Section';

export function Learning() {
  return (
    <Section id="aprendizaje" label="04 · Aprendizaje" title="Sigo aprendiendo, y en comunidad.">
      <p className="intro">{education}</p>
      <div className="panel">
        <p className="label">Ruta CCNA v7 completa</p>
        <p className="panel__big">
          {ccnaPath.length} / {ccnaPath.length}
        </p>
        <ol className="ccna">
          {ccnaPath.map((c) => (
            <li key={c.course}>
              <span>{c.course}</span>
              <span className="label">{c.date}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="learning">
        <div>
          <h3 className="learning__h">También estudié</h3>
          <ul className="chips">
            {certs.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="learning__h">Dónde me actualizo</h3>
          <ul className="community">
            {community.map((e) => (
              <li key={e.name}>
                <span>{e.name}</span>
                <span className="label">{e.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
