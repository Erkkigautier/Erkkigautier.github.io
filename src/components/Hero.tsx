import { links, person } from '../data/profile';
import { ExternalLink } from './ExternalLink';
import { Topology } from './Topology';

export function Hero() {
  return (
    <section className="hero wrap" id="inicio">
      <div className="hero__copy">
        <p className="label">{person.location}</p>
        <h1 className="display">
          {person.firstLine}
          <br />
          {person.secondLine}
        </h1>
        <p className="lead">{person.pitch}</p>
        <div className="actions">
          <a className="btn btn--primary" href="#proyectos">
            Ver proyectos <span aria-hidden="true">→</span>
          </a>
          <ExternalLink className="btn btn--ghost" href={links.linkedin}>
            LinkedIn
          </ExternalLink>
        </div>
      </div>
      <Topology />
    </section>
  );
}
