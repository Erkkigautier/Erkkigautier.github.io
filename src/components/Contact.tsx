import { links } from '../data/profile';
import { ExternalLink } from './ExternalLink';

export function Contact() {
  return (
    <section className="cta wrap" id="contacto" aria-labelledby="contacto-h">
      <h2 id="contacto-h" className="heading-lg">
        ¿Conversamos?
      </h2>
      <p className="lead">
        Escríbeme por LinkedIn para oportunidades de soporte, redes o Modern Workplace.
      </p>
      <div className="actions">
        <ExternalLink className="btn btn--primary" href={links.linkedin}>
          Escribir en LinkedIn <span aria-hidden="true">→</span>
        </ExternalLink>
        <ExternalLink className="btn btn--ghost" href={links.github}>
          GitHub
        </ExternalLink>
      </div>
    </section>
  );
}
