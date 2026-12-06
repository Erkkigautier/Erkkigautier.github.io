import { ccnaPath, certs } from '../data/profile';
import { Section } from './Section';

export function Certifications() {
  return (
    <Section
      id="certificaciones"
      label="04 · Certificaciones"
      title="Cisco Networking Academy y más"
    >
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
      <ul className="certs">
        {certs.map((c) => (
          <li key={c.name}>
            <h3>{c.name}</h3>
            <p className="label">{c.issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
