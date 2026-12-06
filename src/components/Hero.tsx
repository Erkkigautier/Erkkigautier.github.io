import { person } from '../data/profile';
import { Topology } from './Topology';

export function Hero() {
  return (
    <section className="hero wrap" id="inicio">
      <div className="hero__copy">
        <p className="label">{person.location}</p>
        <h1 className="display">{person.greeting}</h1>
        <p className="lead">{person.statement}</p>
        <div className="actions">
          <a className="btn btn--primary" href="#que-hago">
            Conóceme <span aria-hidden="true">↓</span>
          </a>
          <a className="btn btn--ghost" href="#proyectos">
            Ver proyectos
          </a>
        </div>
      </div>
      <Topology />
    </section>
  );
}
