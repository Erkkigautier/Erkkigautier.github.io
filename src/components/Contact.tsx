import { links } from '../data/profile';
import { ExternalLink } from './ExternalLink';

export function Contact() {
  return (
    <section className="cta wrap" id="contacto" aria-labelledby="contacto-h">
      <h2 id="contacto-h" className="heading-lg">
        Sigamos en contacto.
      </h2>
      <p className="lead">Comparto mi recorrido en LinkedIn y mi código en GitHub.</p>
      <div className="actions">
        <ExternalLink className="btn btn--primary" href={links.linkedin}>
          LinkedIn <span aria-hidden="true">↗</span>
        </ExternalLink>
        <ExternalLink className="btn btn--ghost" href={links.github}>
          GitHub <span aria-hidden="true">↗</span>
        </ExternalLink>
      </div>
    </section>
  );
}
